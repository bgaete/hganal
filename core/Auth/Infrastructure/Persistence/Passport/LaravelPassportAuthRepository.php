<?php

namespace Core\Auth\Infrastructure\Persistence\Passport;

use App\Enum\Guard;
use App\Models\Admin;
use App\Models\Assistant;
use App\Models\Customer;
use App\Models\Surgeon;
use App\Packages\Hydra\Actions\Auth\HydraRecoveryPassword;
use Carbon\Carbon;
use Core\Auth\Domain\Entity\Auth;
use Core\Auth\Domain\Entity\AuthAdmin;
use Core\Auth\Domain\Repository\IAuth;
use Exception;

final class LaravelPassportAuthRepository implements IAuth
{

    public function login(string $email, string $password, string $userType)
    {

        $attempt = auth($userType)->attempt(['email' => $email, 'password' => $password]);
        if ($attempt) {
            $auth = auth($userType)->user();

            $token = $auth->createToken($auth->email . '-' . Carbon::now())->accessToken;

            if($userType == "admin"){
                $role = $auth->getRoleNames()[0];
                $permissions = $auth->getPermissionsViaRoles()->pluck("name");

                $auth_user = new AuthAdmin($auth->id, $auth->first_name, $auth->last_name, $auth->email, $token, $userType, $role, $permissions, $auth->is_block ?? null, $auth->is_staff_anesthetist ?? null);

            }else{
                $role = '';

                $permissionsViaRoles = $auth->getPermissionsViaRoles()->pluck("name");
                $directPermissions = $auth->getDirectPermissions()->pluck("name");
                $permissions = $permissionsViaRoles->merge($directPermissions)->unique();
                $auth_user = new AuthAdmin($auth->id, $auth->first_name, $auth->last_name, $auth->email, $token, $userType, $role, $permissions, $auth->is_block ?? null, $auth->is_staff_anesthetist ?? null);

            }

            return $auth_user;
        }
        return null;
    }

    public function sendTokenRecoveryPassword($email): bool
    {
        $user = Admin::where('email', $email)->first();
        if (!$user) {
            $user = Surgeon::where('email', $email)->first();
            if (!$user) {
                $user = Assistant::where('email', $email)->first();
            }
        }

        if (!$user) {
            return false;
        }

        $user->recovery_token = $this->generateRecoveryToken(64);
        $user->save();

        $hydraRecoveryPassword = new HydraRecoveryPassword($user);
        $hydraRecoveryPassword->execute();

        return true;
    }

    public function checkTokenRecoveryPassword($token): bool
    {
        $user = Admin::where('recovery_token', $token)->first();
        if (!$user) {
            $user = Surgeon::where('recovery_token', $token)->first();
            if (!$user) {
                $user = Assistant::where('recovery_token', $token)->first();
            }
        }

        return (bool)$user;
    }

    public function setNewPassword($token, $password): bool
    {
        $user = Admin::where('recovery_token', $token)->first();
        if (!$user) {
            $user = Surgeon::where('recovery_token', $token)->first();
            if (!$user) {
                $user = Assistant::where('recovery_token', $token)->first();
            }
        }
        if (!$user) {
            return false;
        }
        $user->password = bcrypt($password);
        $user->recovery_token = null;
        return $user->save();
    }

    public function logout(string $token, string $userType): bool
    {
        try {
            $auth = auth()->guard($userType)->user();
            if ($auth) {
                foreach ($auth->tokens as $token) {
                    $token->revoke();
                }
            }
            return true;
        } catch (Exception $exception) {
            return false;
        }
    }

    public function findByToken(string $token, string $userType)
    {
        $auth = auth()->guard($userType)->user();
        return !$auth ? null : new AuthAdmin($auth->id, $auth->first_name, $auth->last_name, $auth->email, $token, $userType, $auth->is_block ?? null);
    }

    private function generateRecoveryToken($length = 25): string
    {
        $characters = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
        $charactersLength = strlen($characters);
        $randomString = '';
        for ($i = 0; $i < $length; $i++) {
            $randomString .= $characters[rand(0, $charactersLength - 1)];
        }
        return $randomString;
    }
}
