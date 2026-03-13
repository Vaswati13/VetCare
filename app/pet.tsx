import { StyleSheet, Text, TextInput, View } from "react-native";

export default function AddPet(){

return(

<View style={styles.container}>

<Text style={styles.title}>Add Pet Profile</Text>

<TextInput style={styles.input} placeholder="Pet Name"/>
<TextInput style={styles.input} placeholder="Pet Type"/>
<TextInput style={styles.input} placeholder="Age"/>
<TextInput style={styles.input} placeholder="Breed"/>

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
fontSize:28,
marginBottom:20
},

input:{
width:"80%",
backgroundColor:"white",
padding:12,
marginBottom:15,
borderRadius:10
}

});