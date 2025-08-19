<?php

namespace Core\Admin\Domain\Interfaces;


use Core\Admin\Domain\Entities\AdminEntity;
use Core\Admin\Domain\ValueObjects\AdminId;

interface AdminRepositoryInterface
{

    public function all(): array;

    public function find(AdminId $adminId): ?AdminEntity;

    public function save(AdminEntity $admin): bool;

    public function update(AdminId $adminId, AdminEntity $admin): bool;

    public function delete(AdminId $adminId): bool;

}
