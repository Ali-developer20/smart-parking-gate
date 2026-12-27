let irDetected = 0
let pirDetected = 0
let distance = 0
let capacity = 2
let carsInside = 0
let availableSpaces = 2
let gateMode = 0
let gatePhase = 0
let vehiclePassed = false
basic.forever(function () {
    let darkThreshold = 0
    let lightValue = 0
    if (gateMode == 0 && (distance < 15 && availableSpaces > 0)) {
        gateMode = 1
        gatePhase = 1
        vehiclePassed = false
    } else {
    	
    }
    if (gateMode == 0 && (distance < 15 && availableSpaces > 0)) {
        gateMode = 1
        gatePhase = 1
        vehiclePassed = false
    } else {
    	
    }
    if (gateMode == 0 && (pirDetected < 15 && carsInside > 0)) {
        gateMode = 2
        gatePhase = 1
        vehiclePassed = false
    } else {
    	
    }
    distance = sonar.ping(
    DigitalPin.P1,
    DigitalPin.P1,
    PingUnit.Centimeters
    )
    pirDetected = pins.digitalReadPin(DigitalPin.P1)
    irDetected = pins.digitalReadPin(DigitalPin.P1)
    basic.pause(50)
    if (gatePhase == 1) {
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.pause(50)
        gatePhase = 2
    }
    if (gatePhase == 2) {
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.pause(50)
        gatePhase = 2
        while (irDetected == 0) {
            vehiclePassed = true
            gatePhase = 3
        }
    }
    if (gateMode == 3) {
        basic.pause(800)
        gatePhase = 4
    }
    if (gateMode == 4) {
        gatePhase = 0
        gateMode = 0
        vehiclePassed = false
        basic.pause(800)
    }
    if (gateMode == 1 && (gatePhase == 2 && (irDetected == 1 && vehiclePassed == true))) {
        carsInside = carsInside + 1
        availableSpaces = capacity - carsInside
        vehiclePassed = true
        gatePhase = 3
    }
    if (gateMode == 2 && (gatePhase == 2 && (irDetected == 1 && vehiclePassed == false))) {
        carsInside = carsInside - 1
        availableSpaces = capacity - carsInside
        vehiclePassed = true
        gatePhase = 3
    }
    if (availableSpaces == 0) {
        if (gateMode == 0) {
        	
        }
    }
    if (distance < 15 || gateMode != 0) {
    	
    } else {
    	
    }
    if (lightValue < darkThreshold) {
    	
    } else {
    	
    }
})
