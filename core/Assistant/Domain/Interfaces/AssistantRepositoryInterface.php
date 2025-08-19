<?php

namespace Core\Assistant\Domain\Interfaces;


use Core\Assistant\Domain\Entities\AssistantEntity;
use Core\Assistant\Domain\ValueObjects\AssistantId;

interface AssistantRepositoryInterface
{

    public function all(): array;

    public function find(AssistantId $assistantId): ?AssistantEntity;

    public function save(AssistantEntity $assistant): bool;

    public function update(AssistantId $assistantId, AssistantEntity $assistant): bool;

    public function delete(AssistantId $assistantId): bool;

    public function surgeons(AssistantId $assistantId): ?array;

}
