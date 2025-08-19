<?php

namespace Tests\Unit;

use Core\Shared\Logic\CalculePrices;
use Tests\TestCase;

class CalculePricesTest extends TestCase
{
    /**
     * A basic test example.
     *
     * @return void
     */
    public function test_calculate_total_time_procedures()
    {
        $calculePrices = new CalculePrices([1,2]);
        $this->assertTrue($calculePrices->calculateTotalTimeProcedure() == '03:30:00');
        $calculePrices = new CalculePrices([23,5,8]);
        $this->assertTrue($calculePrices->calculateTotalTimeProcedure() == '07:00:00');
    }

    public function test_calculate_total_anesthetist()
    {
        $calculePrices = new CalculePrices([1,2]);
        $subtotal = $calculePrices->calculeTotalAnesthetist()['subtotal'];
        $discount = $calculePrices->calculeTotalAnesthetist()['discount'];
        $total = $calculePrices->calculeTotalAnesthetist()['total'];
        $this->assertTrue(500000 == $subtotal);
        $this->assertTrue(175000 == $discount);
        $this->assertTrue(325000 == $total);

        $calculePrices = new CalculePrices([18,12]);
        $subtotal = $calculePrices->calculeTotalAnesthetist()['subtotal'];
        $discount = $calculePrices->calculeTotalAnesthetist()['discount'];
        $total = $calculePrices->calculeTotalAnesthetist()['total'];
        $this->assertTrue(700000 == $subtotal);
        $this->assertTrue(210000 == $discount);
        $this->assertTrue( 490000 == $total);

        $calculePrices = new CalculePrices([1]);
        $subtotal = $calculePrices->calculeTotalAnesthetist()['subtotal'];
        $discount = $calculePrices->calculeTotalAnesthetist()['discount'];
        $total = $calculePrices->calculeTotalAnesthetist()['total'];
        $this->assertTrue(250000 == $subtotal);
        $this->assertTrue(0 == $discount);
        $this->assertTrue( 250000 == $total);
    }

    public function test_calculate_procedure()
    {
        $calculePrices = new CalculePrices([1,2]);
        $subtotal = $calculePrices->calculeProcedures('SHARED',2)['subtotal'];
        $discount = $calculePrices->calculeProcedures('SHARED',2)['discount'];
        $total = $calculePrices->calculeProcedures('SHARED',2)['total'];
        $this->assertTrue(1510000 == $subtotal);
        $this->assertTrue(350000 == $discount);
        $this->assertTrue(1160000 == $total);

        $calculePrices = new CalculePrices([1]);
        $subtotal = $calculePrices->calculeProcedures('',0)['subtotal'];
        $discount = $calculePrices->calculeProcedures('',0)['discount'];
        $total = $calculePrices->calculeProcedures('',0)['total'];
        $this->assertTrue(700000 == $subtotal);
        $this->assertTrue(0 == $discount);
        $this->assertTrue(700000 == $total);

    }

    public function test_calculate_total_extra_time()
    {
        $calculePrices = new CalculePrices([1,2]);
        $totalExtraTime = $calculePrices->calculeTotalExtraTime('05:00:00');
        $this->assertTrue(300000 == $totalExtraTime);
    }

    public function test_calculate_extra_night()
    {
        $calculePrices = new CalculePrices();
        $totalExtraTime = $calculePrices->calculeTotalExtraNight('SHARED',2);
        $this->assertTrue(300000 == $totalExtraTime);

        $calculePrices = new CalculePrices();
        $totalExtraTime = $calculePrices->calculeTotalExtraNight('SHARED',3);
        $this->assertTrue(600000 == $totalExtraTime);

        $calculePrices = new CalculePrices();
        $totalExtraTime = $calculePrices->calculeTotalExtraNight('INDIVIDUAL',2);
        $this->assertTrue(410000 == $totalExtraTime);
    }

    public function test_calculate_total_clinical_sample()
    {
        $calculePrices = new CalculePrices();
        $totalClinicalSample = $calculePrices->calculeTotalClinicalSamples(1);
        $this->assertTrue(60000 == $totalClinicalSample);

        $calculePrices = new CalculePrices();
        $totalClinicalSample = $calculePrices->calculeTotalClinicalSamples(3);
        $this->assertTrue(180000 == $totalClinicalSample);

        $calculePrices = new CalculePrices();
        $totalClinicalSample = $calculePrices->calculeTotalClinicalSamples(4);
        $this->assertTrue(240000 == $totalClinicalSample);
    }
}
