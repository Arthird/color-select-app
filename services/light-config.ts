import { Alert } from 'react-native';
import LocalStorage from '@/services/local-storage';

export default class LightConfig {
  constructor() {}

  private static colorRGB = 'rgb(255, 255, 255)';
  private static minBrightness = 0;
  private static maxBrightness = 255;
  private static brightnessCycleTime = 100;
  private static accessPointSSID = 'factory11';
  private static accessPointPass = 'factory11';

  private static url = 'http://192.168.4.1/save';

  public static async update() {
    await this.loadFromStorage();
    const [red, green, blue] = this.colorRGBtoArray();

    const params: Record<string, string> = {
      r: red.toString(),
      g: green.toString(),
      b: blue.toString(),
      bmax: this.maxBrightness.toString(),
      bmin: this.minBrightness.toString(),
      time: this.brightnessCycleTime.toString(),
    };

    if (
      this.accessPointSSID !== 'factory11' ||
      this.accessPointPass !== 'factory11'
    ) {
      params.ssid = this.accessPointSSID;
      params.pass = this.accessPointPass;
    }

    const body = new URLSearchParams(params);

    const timeoutMs = 5000;

    try {
      const response: Response = await Promise.race<Response>([
        fetch(this.url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: body.toString(),
        }),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Request timeout')), timeoutMs)
        ),
      ]);

      if (response.status === 302) {
        Alert.alert('Успех', 'Настройки сохранены!');

        if (
          this.accessPointSSID !== 'factory11' ||
          this.accessPointPass !== 'factory11'
        ) {
          Alert.alert(
            'Важно',
            'Настройки Wi-Fi изменены. Подключитесь к новой сети: ' +
              this.accessPointSSID
          );
        }
      } else {
        throw new Error('Сервер вернул ошибку: ' + response.status);
      }
    } catch (error) {
      Alert.alert(
        'Ошибка',
        'Не удалось сохранить настройки (' + error + '). Проверьте подключение к Wi-Fi ESP32.'
      );
    }
  }

  static async loadFromStorage() {
    this.colorRGB = (await LocalStorage.get('colorRGB')) ?? this.colorRGB;
    this.minBrightness =
      (await LocalStorage.get('minBrightness')) ?? this.minBrightness;
    this.maxBrightness =
      (await LocalStorage.get('maxBrightness')) ?? this.maxBrightness;
    this.brightnessCycleTime =
      (await LocalStorage.get('brightnessCycleTime')) ??
      this.brightnessCycleTime;
    this.accessPointSSID =
      (await LocalStorage.get('accessPointSSID')) ?? this.accessPointSSID;
    this.accessPointPass =
      (await LocalStorage.get('accessPointPass')) ?? this.accessPointPass;
  }
  private static colorRGBtoArray(): number[] {
    const colorRGBStr = this.colorRGB;
    const colorRGBArr = colorRGBStr
      .slice(4, -1)
      .split(',')
      .map(value => +value);
    return colorRGBArr;
  }
}
