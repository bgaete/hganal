<?php


namespace Core\Shared\Domain;


class CriteriaEloquent extends CriteriaValidate
{
    /**
     * CriteriaEloquent constructor.
     * @param $builder
     * @param $orderBy
     * @param $order
     * @param $limit
     * @return mixed
     */
    public function filter($builder, $orderBy, $order, $limit)
    {
        $eloquentEntity = $builder->orderBy(
            $this->validateOrderBy($orderBy),
            $this->validateOrder($order)
        )->where('is_active', true);

        if ($limit > 0) {
            $eloquentEntity->take($limit);
        }

        return $eloquentEntity;
    }


}
