//rnfs
import { Button, ImageBackground, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function HomeScrenn({navigation}) {
  return (
    <ImageBackground source={{uri:"https://tse1.mm.bing.net/th/id/OIP.QBi9b7BwWVK-n5HfLIqJHQHaNK?rs=1&pid=ImgDetMain&o=7&rm=3"}} 
    style={styles.img}
    
    >
        
      <Text>HomeScrenn</Text>
    <Button title='Ir a Juegos' onPress={()=>{ navigation.navigate("Tab")}}/>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
    img:{
         flex:1,
         justifyContent:"center",
         alignItems:"center"
    }

})