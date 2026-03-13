import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Welcome() {

const router = useRouter();

return (

<View style={styles.container}>

<Text style={styles.title}>VetCare 🐾</Text>

<TouchableOpacity
style={styles.button}
onPress={() => router.push("/login")}
>
<Text style={styles.buttonText}>Login</Text>
</TouchableOpacity>

<TouchableOpacity
style={styles.button}
onPress={() => router.push("/signup")}
>
<Text style={styles.buttonText}>Sign Up</Text>
</TouchableOpacity>

</View>

);
}

const styles = StyleSheet.create({

container:{
flex:1,
justifyContent:"center",
alignItems:"center",
backgroundColor:"#FFD6E0"
},

title:{
fontSize:38,
fontWeight:"bold",
color:"#5C4033",
marginBottom:40
},

button:{
backgroundColor:"#6B4F3B",
padding:15,
borderRadius:12,
width:200,
alignItems:"center",
marginBottom:15
},

buttonText:{
color:"white",
fontSize:16
}

});