import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Signup(){

const router = useRouter();

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

return(

<View style={styles.container}>

<Text style={styles.title}>Create Account 🐾</Text>

<TextInput
style={styles.input}
placeholder="Name"
value={name}
onChangeText={setName}
/>

<TextInput
style={styles.input}
placeholder="Email"
value={email}
onChangeText={setEmail}
/>

<TextInput
style={styles.input}
placeholder="Password"
secureTextEntry
value={password}
onChangeText={setPassword}
/>

<TouchableOpacity
style={styles.button}
onPress={() => router.replace("/dashboard")}
>
<Text style={styles.buttonText}>Sign Up</Text>
</TouchableOpacity>

<Text
style={styles.link}
onPress={() => router.push("/login")}
>
Already have an account? Login
</Text>

</View>

)

}

const styles = StyleSheet.create({

container:{
flex:1,
justifyContent:"center",
alignItems:"center",
backgroundColor:"#FFD6E0"
},

title:{
fontSize:32,
fontWeight:"bold",
color:"#5C4033",
marginBottom:40
},

input:{
width:"80%",
backgroundColor:"white",
padding:12,
borderRadius:10,
marginBottom:15
},

button:{
backgroundColor:"#6B4F3B",
padding:15,
borderRadius:12,
width:"80%",
alignItems:"center"
},

buttonText:{
color:"white",
fontSize:16,
fontWeight:"bold"
},

link:{
marginTop:20,
color:"#5C4033"
}

});