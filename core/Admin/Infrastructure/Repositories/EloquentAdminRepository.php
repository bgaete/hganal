<?php

namespace Core\Admin\Infrastructure\Repositories;


use App\Models\Admin as EloquentAdminModel;
use Core\Admin\Domain\Interfaces\AdminRepositoryInterface;
use Core\Admin\Domain\ValueObjects\AdminEmail;
use Core\Admin\Domain\ValueObjects\AdminFirstName;
use Core\Admin\Domain\ValueObjects\AdminId;
use Core\Admin\Domain\Entities\AdminEntity;
use Core\Admin\Domain\ValueObjects\AdminIdNumber;
use Core\Admin\Domain\ValueObjects\AdminIdNumberType;
use Core\Admin\Domain\ValueObjects\AdminLastName;
use Core\Admin\Domain\ValueObjects\AdminPassword;
use Core\Admin\Domain\ValueObjects\AdminPhone;
use Core\Admin\Domain\ValueObjects\AdminPhoneCode;
use Core\Admin\Domain\ValueObjects\AdminRole;
use Core\Admin\Domain\ValueObjects\AdminSecondLastName;
use function PHPUnit\Framework\isEmpty;

class EloquentAdminRepository implements AdminRepositoryInterface
{

    private $eloquentAdminModel;

    public function __construct()
    {
        $this->eloquentAdminModel = new EloquentAdminModel;
    }

    public function all(): array
    {
        $eloquentAdmin = $this->eloquentAdminModel->all();


        $admins = [];

        foreach ($eloquentAdmin as $admin) {


            $admins[] = new AdminEntity(
                new AdminId($admin->id),
                new AdminFirstName($admin->first_name),
                new AdminLastName($admin->last_name),
                new AdminSecondLastName($admin->second_last_name),
                new AdminEmail($admin->email),
                new AdminRole(empty($admin->roles->toArray()) ? "":$admin->getRoleNames()[0]),
                null
            );
        }

        return $admins;
    }

    public function save(AdminEntity $admin): bool
    {
        $adminEloquent = $this->eloquentAdminModel;
        $adminEloquent->first_name = $admin->firstName()->value();
        $adminEloquent->last_name = $admin->lastName()->value();
        $adminEloquent->second_last_name = $admin->secondLastName()->value();
        $adminEloquent->email = $admin->email()->value();
        $adminEloquent->password = bcrypt($admin->password()->value());

        $adminEloquent->assignRole($admin->role()->value());

        return $adminEloquent->save();
    }

    public function delete(AdminId $adminId): bool
    {
        $adminEloquent = $this->eloquentAdminModel->findOrFail($adminId->value());
        return $adminEloquent->delete();
    }

    public function update(AdminId $adminId, AdminEntity $admin): bool
    {
        $adminEloquent = $this->eloquentAdminModel->findOrFail($adminId->value());

        $adminEloquent->first_name = $admin->firstName()->value();
        $adminEloquent->last_name = $admin->lastName()->value();
        $adminEloquent->second_last_name = $admin->secondLastName()->value();
        $adminEloquent->email = $admin->email()->value();

        if ($admin->password()) {
            $adminEloquent->password = bcrypt($admin->password()->value());
        }

        $adminEloquent->syncRoles([]);
        $adminEloquent->syncRoles($admin->role()->value());

        return $adminEloquent->save();
    }

    public function find(AdminId $adminId): ?AdminEntity
    {
        $eloquentAdmin = $this->eloquentAdminModel->findOrFail($adminId->value());

        return new AdminEntity(
            new AdminId($eloquentAdmin->id),
            new AdminFirstName($eloquentAdmin->first_name),
            new AdminLastName($eloquentAdmin->last_name),
            new AdminSecondLastName($eloquentAdmin->second_last_name),
            new AdminEmail($eloquentAdmin->email),
            new AdminRole(empty($eloquentAdmin->roles->toArray()) ? "":$eloquentAdmin->getRoleNames()[0]),
            null);
    }
}
