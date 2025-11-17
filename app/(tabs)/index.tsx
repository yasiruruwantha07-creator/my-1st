import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Button } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const [remainingTime, setRemainingTime] = useState(10 * 60); // 10 minutes in seconds
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && remainingTime > 0) {
      interval = setInterval(() => {
        setRemainingTime((prevTime) => prevTime - 1);
      }, 1000);
    } else if (remainingTime === 0) {
      setIsActive(false);
    }

    return () => clearInterval(interval);
  }, [isActive, remainingTime]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    setIsActive(true);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Countdown</ThemedText>
      <Text style={styles.timerText}>{formatTime(remainingTime)}</Text>
      <Button title="Start" onPress={handleStart} disabled={isActive} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  timerText: {
    fontSize: 48,
    fontWeight: 'bold',
  },
});
