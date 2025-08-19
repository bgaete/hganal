<?php

namespace Core\Role\Infrastructure\Repositories;

use App\Models\Role as EloquentRoleModel;
use Core\Role\Domain\Interfaces\RoleRepositoryInterface;


class EloquentRoleRepository implements RoleRepositoryInterface
{

    private $eloquentRoleModel;

    public function __construct()
    {
        $this->eloquentRoleModel = new EloquentRoleModel;
    }

    public function saveRoles($name, $permissions): bool
    {
        $role = Spatie\Permission\Models\Role::create(['name' => $name, 'guard_name' => 'admin']);

        $role->syncPermissions(\Spatie\Permission\Models\Permission::all());

        return true;
    }
}
