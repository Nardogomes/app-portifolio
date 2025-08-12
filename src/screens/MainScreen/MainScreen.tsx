import React from 'react'
import { Text, View, TouchableOpacity, Linking, Image } from 'react-native'
import { FontAwesome } from '@expo/vector-icons'

import { styles } from './Style';
import img from '../../../assets/ID-SI.jpg'

const openExternalLink = async (linkSocial: string) => {
  let supported

  if(linkSocial == 'linkedin') {
    supported = await Linking.canOpenURL('https://br.linkedin.com/in/ednardogs')
  } else if(linkSocial === 'github') {
    supported = await Linking.canOpenURL('https://github.com/Nardogomes')
  }
  
  switch (linkSocial) {
    case 'linkedin': 
      if (supported) {
        await Linking.openURL('https://br.linkedin.com/in/ednardogs')
      } else {
        console.error("Não é possível abrir o LinkedIn")
      }
      break
    case 'github':
      if (supported) {
        await Linking.openURL('https://github.com/Nardogomes')
      } else {
        console.error("Não é possível abrir o GitHub")
      }
      break
  } 
}

export function MainScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Image source={img} style={styles.img} />
        <Text style={styles.text}>Ednardo Gomes</Text>
      </View>

      <View style={styles.linkContainer}>
        <TouchableOpacity
          style={styles.linkButton} 
          onPress={() => openExternalLink('linkedin')}
        >
          <FontAwesome name={'linkedin'} size={24} color={'#fff'} />
          <Text style={styles.text}>LinkedIn</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => openExternalLink('github')}
        >
          <FontAwesome name={'github'} size={24} color={'#fff'} />
          <Text style={styles.text}>GitHub</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
