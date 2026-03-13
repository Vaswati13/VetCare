import React from "react";
import {
View,
Text,
StyleSheet,
Image,
ScrollView
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";

export default function PetCard(){

const params = useLocalSearchParams();

const pet = {
name: params.name as string,
breed: params.breed as string,
age: params.age as string,
owner: params.owner as string,
image: params.image as string
};

const petID = "VC-" + Math.floor(Math.random()*999999);

return(

<ScrollView style={styles.container}>

<LinearGradient
colors={["#667eea","#764ba2"]}
style={styles.card}
>

<Text style={styles.header}>
VetCare Digital ID
</Text>


<Image
source={
pet.image
? { uri: pet.image }
: require("../assets/dog.png")
}
style={styles.image}
/>


<Text style={styles.petName}>
{pet.name || "Pet Name"}
</Text>


<View style={styles.infoRow}>
<FontAwesome5 name="paw" size={16} color="white"/>
<Text style={styles.infoText}> Breed: {pet.breed || "Unknown"}</Text>
</View>


<View style={styles.infoRow}>
<MaterialIcons name="cake" size={18} color="white"/>
<Text style={styles.infoText}> Age: {pet.age || "0"}</Text>
</View>


<View style={styles.infoRow}>
<MaterialIcons name="person" size={18} color="white"/>
<Text style={styles.infoText}> Owner: {pet.owner || "Owner Name"}</Text>
</View>


<View style={styles.infoRow}>
<MaterialIcons name="badge" size={18} color="white"/>
<Text style={styles.infoText}> Pet ID: {petID}</Text>
</View>


<View style={styles.divider}/>


<Text style={styles.sectionTitle}>
Health Status
</Text>


<View style={styles.healthRow}>

<View style={styles.healthItem}>
<Text style={styles.healthLabel}>Vaccination</Text>
<Text style={styles.healthValue}>Up to Date</Text>
</View>

<View style={styles.healthItem}>
<Text style={styles.healthLabel}>Deworming</Text>
<Text style={styles.healthValue}>Done</Text>
</View>

</View>


<View style={styles.divider}/>


<Text style={styles.sectionTitle}>
Emergency Contact
</Text>

<View style={styles.infoRow}>
<MaterialIcons name="phone" size={18} color="white"/>
<Text style={styles.infoText}> +91 9876543210</Text>
</View>


<View style={styles.divider}/>


<Text style={styles.sectionTitle}>
QR Identification
</Text>


<View style={styles.qrBox}>
<Text style={{color:"#777"}}>
QR CODE
</Text>
</View>


<Text style={styles.footer}>
Scan to verify pet identity
</Text>


</LinearGradient>

</ScrollView>

);

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#f2f5ff"
},

card:{
margin:20,
padding:25,
borderRadius:25,
alignItems:"center",
shadowColor:"#000",
shadowOpacity:0.2,
shadowRadius:10,
elevation:8
},

header:{
fontSize:20,
color:"white",
marginBottom:15,
fontWeight:"bold"
},

image:{
width:120,
height:120,
borderRadius:60,
marginBottom:10,
borderWidth:3,
borderColor:"white"
},

petName:{
fontSize:26,
color:"white",
fontWeight:"bold",
marginBottom:10
},

infoRow:{
flexDirection:"row",
alignItems:"center",
marginVertical:3
},

infoText:{
color:"white",
fontSize:15,
marginLeft:5
},

divider:{
height:1,
width:"100%",
backgroundColor:"rgba(255,255,255,0.4)",
marginVertical:15
},

sectionTitle:{
color:"white",
fontSize:18,
fontWeight:"bold",
marginBottom:10
},

healthRow:{
flexDirection:"row",
justifyContent:"space-between",
width:"100%"
},

healthItem:{
alignItems:"center",
flex:1
},

healthLabel:{
color:"#ddd",
fontSize:13
},

healthValue:{
color:"white",
fontSize:15,
fontWeight:"bold"
},

qrBox:{
width:120,
height:120,
backgroundColor:"white",
borderRadius:10,
alignItems:"center",
justifyContent:"center",
marginTop:10
},

footer:{
color:"#ddd",
fontSize:12,
marginTop:10
}

});