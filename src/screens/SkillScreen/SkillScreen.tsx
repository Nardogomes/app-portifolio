import React from 'react'
import { Text, View } from 'react-native'

import { styles } from './Style'

export function SkillScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View>
          <Text style={styles.text}>HTML</Text>
        </View>
        <Text>⭐⭐⭐⭐⭐</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.text}>CSS</Text>
        <Text>⭐⭐⭐⭐⭐</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.text}>Javascript</Text>
        <Text>⭐⭐⭐⭐</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.text}>React</Text>
        <Text>⭐⭐⭐</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.text}>Typescript</Text>
        <Text>⭐⭐⭐</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.text}>React Native</Text>
        <Text>⭐⭐</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.text}>Docker</Text>
        <Text>⭐⭐</Text>
      </View>
    </View>
  );
}
