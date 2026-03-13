import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function Dashboard(){

const router = useRouter();

return(

<ScrollView style={styles.container}>

<LinearGradient
colors={["#4facfe","#00f2fe"]}
style={styles.header}
>

<Text style={styles.title}>VetCare 🐾</Text>
<Text style={styles.subtitle}>Smart Pet Care App</Text>

</LinearGradient>

<View style={styles.grid}>

<Card title="Add Pet" icon="pets" color="#FF6B6B" route="/addPet"/>
<Card title="Digital Card" icon="credit-card" color="#6C5CE7" route="/digitalCard"/>
<Card title="Lost Pet" icon="search" color="#00B894" route="/lostPet"/>
<Card title="Reminders" icon="alarm" color="#FDCB6E" route="/healthReminder"/>
<Card title="Vaccination" icon="vaccines" color="#FD79A8" route="/vaccination"/>
<Card title="Adoption" icon="favorite" color="#E84393" route="/adoption"/>
<Card title="Community" icon="groups" color="#00CEC9" route="/community"/>
<Card title="AI Doctor" icon="smart-toy" color="#0984E3" route="/aiDoctor"/>
<Card title="Pregnant Care" icon="pregnant-woman" color="#A29BFE" route="/pregnantCare"/>
<Card title="SOS" icon="warning" color="#D63031" route="/sos"/>

</View>

</ScrollView>

);

function Card({title,icon,color,route}:any){

return(

<TouchableOpacity
style={[styles.card,{backgroundColor:color}]}
onPress={()=>router.push(route)}
>

<MaterialIcons name={icon} size={34} color="white"/>

<Text style={styles.cardText}>{title}</Text>

</TouchableOpacity>

);

}

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#F5F6FA"
},

header:{
padding:35,
borderBottomLeftRadius:40,
borderBottomRightRadius:40,
alignItems:"center"
},

title:{
fontSize:34,
fontWeight:"bold",
color:"white"
},

subtitle:{
marginTop:6,
fontSize:16,
color:"white"
},

grid:{
flexDirection:"row",
flexWrap:"wrap",
justifyContent:"center",
marginTop:20
},

card:{
width:150,
height:120,
margin:10,
borderRadius:22,
justifyContent:"center",
alignItems:"center",

shadowColor:"#000",
shadowOpacity:0.3,
shadowRadius:10,
elevation:10
},

cardText:{
color:"white",
marginTop:8,
fontWeight:"bold",
textAlign:"center"
}

});