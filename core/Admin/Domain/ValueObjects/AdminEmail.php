<?php


namespace Core\Admin\Domain\ValueObjects;

use InvalidArgumentException;
use Core\Shared\ValueObjects\Email;

final class AdminEmail extends Email
{
    private $value;

    /**
     * AssistantEmail constructor.
     * @param string $email
     * @throws InvalidArgumentException
     */
    public function __construct(string $email)
    {
        parent::__construct($email);
        $this->value = $email;
    }

    public function value(): string
    {
        return $this->value;
    }

}

