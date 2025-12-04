import LightConfig from '@/services/light-config';
import LocalStorage from '@/services/local-storage';
import Slider from '@react-native-community/slider';
import { useEffect, useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ColorPicker, {
  ColorFormatsObject,
  HueSlider,
  InputWidget,
  Panel1,
  Swatches,
} from 'reanimated-color-picker';

export default function ColorPickerPage() {
  const [isApplying, setIsApplying] = useState<boolean>(false);
  const [colorRGB, setColorRGB] = useState<string>('rgb(255, 255, 255)');
  const [minBrightness, setMinBrightness] = useState(0);
  const [maxBrightness, setMaxBrightness] = useState(255);
  const [brightnessCycleTime, setBrightnessCycleTime] = useState(100);

  useEffect(() => {
    const loadData = async () => {
      const colorRGB = await LocalStorage.get('colorRGB');
      const minBrightness = await LocalStorage.get('minBrightness');
      const maxBrightness = await LocalStorage.get('maxBrightness');
      const brightnessCycleTime = await LocalStorage.get('brightnessCycleTime');

      if (colorRGB != null) setColorRGB(colorRGB);
      if (minBrightness != null) setMinBrightness(minBrightness);
      if (maxBrightness != null) setMaxBrightness(maxBrightness);
      if (brightnessCycleTime != null)
        setBrightnessCycleTime(brightnessCycleTime);
    };

    loadData();
  }, []);

  function handleColorChange(newColor: ColorFormatsObject) {
    setColorRGB(newColor.rgb);
    LocalStorage.set('colorRGB', newColor.rgb);
  }
  function handleMinBrightnessChange(newValue: number) {
    if (newValue > maxBrightness) handleMaxBrightnessChange(newValue);
    setMinBrightness(newValue);
    LocalStorage.set('minBrightness', newValue);
  }
  function handleMaxBrightnessChange(newValue: number) {
    if (newValue < minBrightness) handleMinBrightnessChange(newValue);
    setMaxBrightness(newValue);
    LocalStorage.set('maxBrightness', newValue);
  }
  function handleBrightnessCycleTimeChange(newValue: number) {
    setBrightnessCycleTime(newValue);
    LocalStorage.set('brightnessCycleTime', newValue);
  }

  return (
    <SafeAreaView edges={['top', 'right', 'left']}>
      <ScrollView style={styles.mainContainer}>
        <ColorPicker
          style={styles.colorPicker}
          boundedThumb={true}
          value={colorRGB}
          onCompleteJS={handleColorChange}
        >
          <Panel1 />
          <HueSlider />

          <InputWidget
            defaultFormat="RGB"
            disableAlphaChannel={true}
            formats={['RGB']}
          />

          <Swatches />
        </ColorPicker>

        <Text style={styles.sliderTitle}>Minimum brightness</Text>
        <Slider
          minimumTrackTintColor={'#007aff'}
          thumbTintColor={'#007aff'}
          style={styles.slider}
          minimumValue={0}
          maximumValue={255}
          value={minBrightness}
          onValueChange={handleMinBrightnessChange}
        />

        <Text style={styles.sliderTitle}>Maximum brightness</Text>
        <Slider
          style={styles.slider}
          minimumTrackTintColor={'#007aff'}
          thumbTintColor={'#007aff'}
          minimumValue={0}
          maximumValue={255}
          value={maxBrightness}
          onValueChange={handleMaxBrightnessChange}
        />

        <Text style={styles.sliderTitle}>Cycle time </Text>
        <Slider
          style={styles.slider}
          minimumTrackTintColor={'#007aff'}
          thumbTintColor={'#007aff'}
          minimumValue={0}
          maximumValue={255}
          value={brightnessCycleTime * 2}
          onValueChange={handleBrightnessCycleTimeChange}
        />
        <View style={styles.button}>
          <Button
            title={isApplying ? 'Applying...' : 'Apply settings'}
            onPress={async () => {
              setIsApplying(true);
              await LightConfig.update();
              setIsApplying(false);
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 1000,
    backgroundColor: 'white',
    padding: '2%',
    height: '100%',
  },
  colorPicker: {
    gap: 10,
  },
  sliderTitle: {
    fontSize: 20,
  },
  slider: {
    marginTop: 5,
  },
  button: {
    alignSelf: 'center',
    marginTop: 10,
    width: '80%',
  },
});
