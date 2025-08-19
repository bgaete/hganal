<?php


namespace Core\Shared\Domain;

class CriteriaValidate
{
    private $orderByAllowed = ['id'];
    private $orderAllowed = ['asc', 'desc'];

    public function setOrderByAllowed(array $orderByAllowed): void
    {
        $this->orderByAllowed = $orderByAllowed;
    }


    public function validateOrderBy(string $orderBy): string
    {
        $orderBy = strtolower($orderBy ?? 'id');

        if (!in_array($orderBy, $this->orderByAllowed)) {
            $orderBy = 'id';
        }

        return $orderBy;
    }

    public function validateOrder(string $order): string
    {
        $order = strtolower($order ?? 'asc');

        if (!in_array($order, $this->orderAllowed)) {
            $order = 'asc';
        }

        return $order;
    }
}
