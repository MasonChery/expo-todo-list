import React, { useState } from "react";
import { StyleSheet, View, FlatList, Text } from "react-native";
import { CheckBox, Input, Button } from "@rneui/themed";

export default function App() {
  const [tasks, setTasks] = useState([
    { key: "1", description: "Meal Prep For the Week", completed: false },
    { key: "2", description: "Take Car to dealership For maintenance", completed: true },
    { key: "3", description: "Wash Hair", completed: false },
  ]);

  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;

    const newItem = {
      key: Date.now().toString(),
      description: newTask,
      completed: false,
    };

    setTasks([...tasks, newItem]);
    setNewTask("");
  };
  
  const renderItem = ({ item }) => (
    <CheckBox
      checked={item.completed}
      title={
        <Text style={item.completed ? styles.completedText : styles.normalText}>
          {item.description}
        </Text>
      }
    />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>To-Do List</Text>

      <Input
        placeholder="Enter a new task..."
        value={newTask}
        onChangeText={setNewTask}
        onSubmitEditing={addTask}
      />

      <Button title="Add" onPress={addTask} 
      buttonStyle={styles.addButton}
      titleStyle={{ fontSize: 14 }
    }/>
      
      <FlatList data={tasks} renderItem={renderItem} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
    

  },
  title: {
    fontSize: 45,
    textAlign: "center",
    marginBottom: 20,
    
  },
  completedText: {
    textDecorationLine: "line-through",
    textDecorationStyle: "solid",
    color: "gray",
    fontSize: 18,
  },
  normalText: {
    fontSize: 20,
  },

  addButton: {
    width: 80,    
    height: 35,      
    alignSelf: "center",
    backgroundColor:"red"
  },
});
