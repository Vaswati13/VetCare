import { MaterialIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Community() {

const [posts, setPosts] = useState([
{
id:"1",
name:"Bella",
image:"https://placedog.net/400/300",
likes:12
},
{
id:"2",
name:"Rocky",
image:"https://placedog.net/401/300",
likes:5
},
{
id:"3",
name:"Milo",
image:"https://placedog.net/402/300",
likes:9
}
]);

const likePost = (id:any)=>{
setPosts(
posts.map(p =>
p.id === id ? {...p, likes:p.likes+1} : p
)
);
};

const renderPost = ({item}:any)=>(
<View style={styles.post}>

<Text style={styles.petName}>{item.name}</Text>

<Image
source={{uri:item.image}}
style={styles.image}
/>

<View style={styles.actions}>

<TouchableOpacity
onPress={()=>likePost(item.id)}
style={styles.likeButton}
>

<MaterialIcons name="favorite" size={22} color="red"/>

<Text style={styles.likeText}>{item.likes}</Text>

</TouchableOpacity>

</View>

</View>
);

return(

<View style={styles.container}>

<Text style={styles.title}>Pet Community 🐾</Text>

<FlatList
data={posts}
renderItem={renderPost}
keyExtractor={(item)=>item.id}
/>

</View>

);

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#ffe4ec",
paddingTop:40
},

title:{
fontSize:28,
fontWeight:"bold",
textAlign:"center",
marginBottom:20,
color:"#5c4033"
},

post:{
backgroundColor:"white",
margin:15,
borderRadius:15,
padding:10,

shadowColor:"#000",
shadowOpacity:0.2,
shadowRadius:6,
elevation:5
},

petName:{
fontSize:18,
fontWeight:"bold",
marginBottom:8
},

image:{
width:"100%",
height:200,
borderRadius:10
},

actions:{
flexDirection:"row",
marginTop:10
},

likeButton:{
flexDirection:"row",
alignItems:"center"
},

likeText:{
marginLeft:5,
fontSize:16
}

});