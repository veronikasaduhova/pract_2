import React from 'react';
import { Text, View, Button, Image } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <View style={{flex:1, alignItems:'center', justifyContent:'center'}}>
      <Text>Про мене : Садихова Вероніка Ельдаріна !</Text>
      <Text>студентка 4 курсу крфк каі </Text>
      <Text>121 спеціальності "Інженерія програмного забезпечення" </Text>

      <Button
        title="Освіта"
        color="black"
        onPress={() => navigation.navigate('Education')}
      />

      <Button
        title="Хобі"
        color="black"
        onPress={() => navigation.navigate('Hobbies')}
      />
    </View>
  );
}

function EducationScreen({ navigation }) {
  return (
    <View style={{flex:1, alignItems:'center', justifyContent:'center'}}>
      <Text>навчаюся та розвиваю IT сферу</Text>

      <Button
        title="Досягнення"
        color="black"
        onPress={() => navigation.navigate('Achievements')}
      />

      <Button title="Назад" color="black" onPress={() => navigation.goBack()} />
    </View>
  );
}

function HobbiesScreen({ navigation }) {
  return (
    <View style={{flex:1, alignItems:'center', justifyContent:'center'}}>
      <Text>я люблю котиків та програмування</Text>

      <Button title="Назад" color="black" onPress={() => navigation.goBack()} />
    </View>
  );
}

function AchievementsScreen({ navigation }) {
  return (
    <View style={{flex:1, alignItems:'center', justifyContent:'center'}}>
      <Text>Мої досягнення:</Text>

      <Image
        source={{uri: 'https://i.postimg.cc/d3432tj8/chiikawa-removebg-preview.png'}}
        style={{width:100, height:100}}
      />

      <Text>вдосконалила навички а також продовжую покращувати себе</Text>

      <Button title="Назад" color="black" onPress={() => navigation.goBack()} />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Головна" component={HomeScreen} />
        <Stack.Screen name="Education" component={EducationScreen} />
        <Stack.Screen name="Hobbies" component={HobbiesScreen} />
        <Stack.Screen name="Achievements" component={AchievementsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}