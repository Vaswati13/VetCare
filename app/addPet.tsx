import React, { useState } from "react";
import {
View,
Text,
TextInput,
StyleSheet,
TouchableOpacity,
ScrollView,
Image,
Modal
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import * as ImagePicker from "expo-image-picker";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function AddPet(){

const router = useRouter();

const [petName,setPetName] = useState("");
const [breed,setBreed] = useState("");
const [age,setAge] = useState("");
const [owner,setOwner] = useState("");
const [image,setImage] = useState<any>(null);

const [modalVisible,setModalVisible] = useState(false);

const pickImage = async ()=>{

let result = await ImagePicker.launchImageLibraryAsync({
mediaTypes: ImagePicker.MediaTypeOptions.Images,
quality:1
});

if(!result.canceled){
setImage(result.assets[0].uri);
}

};

const savePet = ()=>{

const pet = {
name:petName,
breed:breed,
age:age,
owner:owner,
image:image
};

(globalThis as any).savedPets = (globalThis as any).savedPets || [];
(globalThis as any).savedPets.push(pet);

setModalVisible(true);

};

return(

<ScrollView style={styles.container}>

<LinearGradient
colors={["#36D1DC","#5B86E5"]}
style={styles.header}
>
<Text style={styles.title}>Add Pet Profile 🐶</Text>
</LinearGradient>

<View style={styles.form}>

<TouchableOpacity
style={styles.imagePicker}
onPress={pickImage}
>

{image ?

<Image source={{uri:image}} style={styles.image}/>

:

<MaterialIcons name="add-a-photo" size={40} color="#555"/>

}

</TouchableOpacity>

<TextInput
placeholder="Pet Name"
style={styles.input}
value={petName}
onChangeText={setPetName}
/>

<TextInput
placeholder="Breed"
style={styles.input}
value={breed}
onChangeText={setBreed}
/>

<TextInput
placeholder="Age"
style={styles.input}
value={age}
onChangeText={setAge}
/>

<TextInput
placeholder="Owner Name"
style={styles.input}
value={owner}
onChangeText={setOwner}
/>

<TouchableOpacity
style={styles.button}
onPress={savePet}
>
<Text style={styles.buttonText}>Save Pet Profile</Text>
</TouchableOpacity>

</View>

{/* SUCCESS POPUP */}

<Modal
visible={modalVisible}
transparent
animationType="fade"
>

<View style={styles.modalContainer}>

<View style={styles.modalBox}>

<MaterialIcons name="pets" size={50} color="#4CAF50"/>

<Text style={styles.successTitle}>
Pet Saved Successfully 🐾
</Text>

<TouchableOpacity
style={styles.viewButton}
onPress={()=>{
setModalVisible(false)
router.push("/petsList")
}}
>

<Text style={styles.viewText}>View Saved Pets</Text>

</TouchableOpacity>

</View>

</View>

</Modal>

</ScrollView>

);

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#f6f8ff"
},

header:{
padding:30,
alignItems:"center",
borderBottomLeftRadius:30,
borderBottomRightRadius:30
},

title:{
fontSize:26,
fontWeight:"bold",
color:"white"
},

form:{
padding:20
},

imagePicker:{
width:120,
height:120,
borderRadius:60,
backgroundColor:"#eee",
alignSelf:"center",
justifyContent:"center",
alignItems:"center",
marginBottom:20
},

image:{
width:120,
height:120,
borderRadius:60
},

input:{
backgroundColor:"white",
padding:15,
borderRadius:12,
marginBottom:15,
fontSize:16
},

button:{
backgroundColor:"#ff6b6b",
padding:16,
borderRadius:12,
alignItems:"center"
},

buttonText:{
color:"white",
fontSize:18,
fontWeight:"bold"
},

modalContainer:{
flex:1,
backgroundColor:"rgba(0,0,0,0.5)",
justifyContent:"center",
alignItems:"center"
},

modalBox:{
backgroundColor:"white",
padding:30,
borderRadius:20,
alignItems:"center",
width:"80%"
},

successTitle:{
fontSize:20,
fontWeight:"bold",
marginTop:10,
marginBottom:20
},

viewButton:{
backgroundColor:"#4CAF50",
padding:12,
borderRadius:10
},

viewText:{
color:"white",
fontWeight:"bold"
}

});