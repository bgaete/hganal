<?php

namespace Core\Assistant\Domain\Entities;

class AssistantSurgeonEntity
{
    private $surgeon_id;
    private $assistant_id;

    public function __construct(
        $surgeon_id,
        $assistant_id
    )
    {
        $this->surgeon_id = $surgeon_id;
        $this->assistant_id = $assistant_id;
    }

}
