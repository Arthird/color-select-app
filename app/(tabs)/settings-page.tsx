import LightConfig from '@/services/light-config';
import LocalStorage from '@/services/local-storage';
import { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsPage() {
  const [isApplying, setIsApplying] = useState<boolean>(false);
  const [accessPointSSID, setAccessPointSSID] = useState('factory11');
  const [accessPointPass, setAccessPointPass] = useState('factory11');

  useEffect(() => {
    const loadData = async () => {
      const accessPointSSID = await LocalStorage.get('accessPointSSID');
      const accessPointPass = await LocalStorage.get('accessPointPass');

      if (accessPointSSID != null) setAccessPointSSID(accessPointSSID);
      if (accessPointPass != null) setAccessPointPass(accessPointPass);
    };

    loadData();
  }, []);

  function handleAccessPointSSIDChange(newValue: string) {
    setAccessPointSSID(newValue);
    LocalStorage.set('accessPointSSID', newValue);
  }
  function handleAccessPointPassChange(newValue: string) {
    setAccessPointPass(newValue);
    LocalStorage.set('accessPointPass', newValue);
  }
  function resetToDefaults() {
    handleAccessPointPassChange('factory11');
    handleAccessPointSSIDChange('factory11');
  }

  return (
    <SafeAreaView style={styles.mainContainer}>
      <Text style={styles.title}>Device's access point settings</Text>
      <TextInput
        placeholder="New name"
        style={styles.input}
        underlineColorAndroid="#666666"
        onChangeText={handleAccessPointSSIDChange}
        value={accessPointSSID}
        autoCorrect={false}
        autoCapitalize="none"
      />
      <TextInput
        placeholder="New password"
        style={styles.input}
        underlineColorAndroid="#666666"
        onChangeText={handleAccessPointPassChange}
        value={accessPointPass}
        autoCorrect={false}
        autoCapitalize="none"
      />
      <View style={styles.button}>
        <Button title="Reset to defaults" onPress={resetToDefaults} />
      </View>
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    maxWidth: 1000,
    backgroundColor: 'white',
    padding: '2%',
    height: '100%',
  },
  title: {
    fontSize: 24,
    marginBottom: 10,
    fontWeight: 500,
  },
  input: {
    width: '80%',
    fontSize: 22,
  },
  button: {
    marginTop: 10,
    width: '80%',
  },
});
