# firmware

Embedded code running on the RC car (ESP32 DevKit, Arduino framework, PlatformIO).

## Build and flash

```bash
pip install platformio
cd firmware
pio run                 # build
pio run -t upload       # flash the board over USB
pio device monitor      # serial monitor (115200 baud)
```

The current program blinks the built-in LED (GPIO 2).
