function closeGate () {
    pins.digitalWritePin(DigitalPin.P15, 0)
    pins.digitalWritePin(DigitalPin.P14, 1)
    basic.pause(500)
    pins.servoWritePin(AnalogPin.P4, 0)
    basic.pause(300)
    pins.digitalWritePin(DigitalPin.P14, 0)
    pins.digitalWritePin(DigitalPin.P13, 1)
}
function openGate () {
    pins.digitalWritePin(DigitalPin.P13, 0)
    pins.digitalWritePin(DigitalPin.P14, 1)
    basic.pause(500)
    pins.servoWritePin(AnalogPin.P4, 90)
    pins.digitalWritePin(DigitalPin.P14, 0)
    pins.digitalWritePin(DigitalPin.P15, 1)
}
let vehiclePassed = false
let gatePhase = 0
let exitSensor = 0
let lightValue = 0
let entryIR = 0
let distance = 0
led.enable(false)
let capacity = 2
let carsInside = 0
let availableSpaces = 2
let gateMode = 0
let vehicleCounted = 0
pins.servoWritePin(AnalogPin.P4, 0)
pins.digitalWritePin(DigitalPin.P13, 1)
pins.digitalWritePin(DigitalPin.P14, 0)
pins.digitalWritePin(DigitalPin.P15, 0)
pins.digitalWritePin(DigitalPin.P16, 0)
pins.digitalWritePin(DigitalPin.P9, 0)
basic.forever(function () {
    let darkThreshold = 0
    distance = sonar.ping(
    DigitalPin.P0,
    DigitalPin.P0,
    PingUnit.Centimeters
    )
    entryIR = pins.digitalReadPin(DigitalPin.P2)
    lightValue = pins.digitalReadPin(DigitalPin.P3)
    exitSensor = pins.digitalReadPin(DigitalPin.P8)
    basic.pause(300)
    if (gateMode == 0 && gatePhase == 0) {
        if (distance < 15 && availableSpaces > 0) {
            gateMode = 1
            gatePhase = 1
            vehiclePassed = 0
        } else if (exitSensor == 1 && carsInside > 0) {
            gateMode = 2
            gatePhase = 1
            vehiclePassed = false
        }
    }
    if (gatePhase == 1) {
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.pause(890)
        gatePhase = 2
    }
    if (gatePhase == 2 && vehiclePassed == false) {
        if (gateMode == 1 && entryIR == 0) {
            carsInside = carsInside + 1
            availableSpaces = capacity - carsInside
            vehiclePassed = true
            gatePhase = 3
        } else if (gateMode == 2 && exitSensor == 0) {
            carsInside = carsInside - 1
            availableSpaces = capacity - carsInside
            vehiclePassed = true
            gatePhase = 3
        }
    }
    if (gatePhase == 3) {
        basic.pause(500)
        pins.servoWritePin(AnalogPin.P0, 0)
        basic.pause(500)
        gateMode = 0
        gatePhase = 0
        vehiclePassed = false
    }
    if (availableSpaces == 0) {
        basic.showString("FULL")
        basic.showIcon(IconNames.No)
    } else {
        basic.showNumber(availableSpaces)
    }
    if (lightValue < darkThreshold) {
        pins.digitalWritePin(DigitalPin.P3, 1)
    } else {
        pins.digitalWritePin(DigitalPin.P3, 0)
    }
})
