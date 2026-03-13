import { StyleSheet, Text, View } from "react-native";

export default function DigitalCard(){

return(

<View style={styles.container}>

<Text style={styles.title}>Pet Digital Card</Text>

<View style={styles.card}>

<Text>🐶 Name: Bruno</Text>
<Text>Breed: Labrador</Text>
<Text>Age: 2 years</Text>
<Text>Owner: Rahul</Text>

</View>

</View>

)

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#FFD6E0",
alignItems:"center",
justifyContent:"center"
},

title:{
fontSize:26,
marginBottom:20
},

card:{
backgroundColor:"white",
padding:20,
borderRadius:15,
width:"80%"
}

});