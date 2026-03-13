import React, { useState } from "react";
import {
View,
Text,
StyleSheet,
FlatList,
Image,
TouchableOpacity,
Alert
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function PetsList(){

const router = useRouter();

const [pets,setPets] = useState((globalThis as any).savedPets || []);
const [menuIndex,setMenuIndex] = useState<number | null>(null);


const deletePet = (index:number)=>{

Alert.alert(
"Delete Pet",
"Are you sure you want to delete?",
[
{ text:"Cancel" },

{
text:"Delete",
onPress:()=>{

const updated=[...pets];

updated.splice(index,1);

setPets(updated);

(globalThis as any).savedPets = updated;

}
}

]
);

};


const editPet = (index:number)=>{

router.push({
pathname:"/editPet",
params:{index:index}
});

};


return(

<View style={styles.container}>

<LinearGradient
colors={["#36D1DC","#5B86E5"]}
style={styles.header}
>

<Text style={styles.title}>
Saved Pets 🐾
</Text>

</LinearGradient>


{pets.length === 0 ? (

<Text style={styles.emptyText}>
No Pets Added Yet 🐶
</Text>

):(


<FlatList

data={pets}

keyExtractor={(item,index)=>index.toString()}

renderItem={({item,index})=>(

<View style={styles.card}>

<Image
source={{uri:item.image}}
style={styles.image}
/>

<View style={styles.info}>

<Text style={styles.name}>
{item.name}
</Text>

<Text style={styles.detail}>
Breed: {item.breed}
</Text>

<Text style={styles.detail}>
Age: {item.age}
</Text>

<Text style={styles.detail}>
Owner: {item.owner}
</Text>

</View>


<TouchableOpacity
style={styles.menuButton}
onPress={()=>setMenuIndex(menuIndex===index ? null : index)}
>

<MaterialIcons
name="more-vert"
size={24}
color="black"
/>

</TouchableOpacity>


{menuIndex===index &&(

<View style={styles.menu}>

<TouchableOpacity
style={styles.menuItem}
onPress={()=>editPet(index)}
>

<Text style={styles.menuText}>
Edit
</Text>

</TouchableOpacity>


<TouchableOpacity
style={styles.menuItem}
onPress={()=>deletePet(index)}
>

<Text style={[styles.menuText,{color:"red"}]}>
Delete
</Text>

</TouchableOpacity>

</View>

)}

</View>

)}

 />

)}

</View>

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
fontSize:28,
fontWeight:"bold",
color:"white"
},

emptyText:{
textAlign:"center",
marginTop:40,
fontSize:18
},

card:{
flexDirection:"row",
backgroundColor:"white",
margin:15,
padding:15,
borderRadius:15,

shadowColor:"#000",
shadowOpacity:0.1,
shadowRadius:5,
elevation:5
},

image:{
width:80,
height:80,
borderRadius:40,
marginRight:15
},

info:{
flex:1,
justifyContent:"center"
},

name:{
fontSize:20,
fontWeight:"bold"
},

detail:{
fontSize:14,
marginTop:3
},

menuButton:{
padding:5
},

menu:{
position:"absolute",
right:10,
top:40,
backgroundColor:"white",
borderRadius:10,
padding:10,
elevation:5
},

menuItem:{
paddingVertical:5
},

menuText:{
fontSize:16
}

});