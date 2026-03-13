import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function EditPet(){

const router = useRouter();
const params = useLocalSearchParams();

const index = Number(params.index);

const pets = (globalThis as any).savedPets || [];

const pet = pets[index];

const [name,setName] = useState(pet.name);
const [breed,setBreed] = useState(pet.breed);
const [age,setAge] = useState(pet.age);
const [owner,setOwner] = useState(pet.owner);

const updatePet = ()=>{

if(!name || !breed || !age || !owner){

alert("Please fill all fields")

return;

}

pets[index] = {
...pet,
name,
breed,
age,
owner
};

(globalThis as any).savedPets = pets;

alert("Pet Updated Successfully 🐾");

router.back();

};

return(

<View style={styles.container}>

<Text style={styles.title}>Edit Pet 🐾</Text>

<TextInput
style={styles.input}
value={name}
onChangeText={setName}
placeholder="Pet Name"
/>

<TextInput
style={styles.input}
value={breed}
onChangeText={setBreed}
placeholder="Breed"
/>

<TextInput
style={styles.input}
value={age}
onChangeText={setAge}
placeholder="Age"
/>

<TextInput
style={styles.input}
value={owner}
onChangeText={setOwner}
placeholder="Owner"
/>

<TouchableOpacity
style={styles.button}
onPress={updatePet}
>

<Text style={styles.buttonText}>
Update Pet
</Text>

</TouchableOpacity>

</View>

);

}

const styles = StyleSheet.create({

container:{
flex:1,
padding:20,
backgroundColor:"#f6f8ff"
},

title:{
fontSize:26,
fontWeight:"bold",
marginBottom:20
},

input:{
backgroundColor:"white",
padding:12,
borderRadius:10,
marginBottom:15,
fontSize:16
},

button:{
backgroundColor:"#5B86E5",
padding:15,
borderRadius:12,
alignItems:"center"
},

buttonText:{
color:"white",
fontSize:18,
fontWeight:"bold"
}

});