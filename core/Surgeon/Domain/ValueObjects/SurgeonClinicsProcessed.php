<?php

namespace Core\Surgeon\Domain\ValueObjects;

final class SurgeonClinicsProcessed
{
    private int $clinicId;
    private bool $isPreferred;

    public function __construct(array $data)
    {
        // Validar que el array contenga las claves necesarias
        $this->validateArray($data[0]);

        $this->clinicId = (int)$data['id'];
        $this->isPreferred = filter_var($data['is_preferred'], FILTER_VALIDATE_BOOLEAN);
    }

    // Validar que el array contenga las claves necesarias
    private function validateArray(array $data): void
    {
        $requiredKeys = ['id', 'is_preferred'];
        $missingKeys = array_diff($requiredKeys, array_keys($data));
        if (!empty($missingKeys)) {
            throw new \InvalidArgumentException(
                "El array proporcionado debe contener las claves: 'id' y 'is_preferred'. Faltan: " . implode(', ', $missingKeys)
            );
        }
    }

    // Método para obtener el ID de la clínica
    public function clinicId(): int
    {
        return $this->clinicId;
    }

    // Método para verificar si es preferida
    public function isPreferred(): bool
    {
        return $this->isPreferred;
    }

    // Método para convertir el objeto a un array
    public function toArray(): array
    {
        return [
            'id' => $this->clinicId,
            'is_preferred' => $this->isPreferred,
        ];
    }

    // Método para crear múltiples instancias desde un array de datos
    public static function fromCollection(array $clinics): array
    {
        return array_map(
            fn($clinic) => new self($clinic),
            $clinics
        );
    }

    // Método para convertir una colección de objetos a un array
    public static function toCollectionArray(array $clinicsProcessed): array
    {
        return array_map(
            fn(SurgeonClinicsProcessed $clinic) => $clinic->toArray(),
            $clinicsProcessed
        );
    }
}
