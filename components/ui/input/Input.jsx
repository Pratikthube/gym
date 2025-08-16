import { View, Text, TextInput } from 'react-native';
import { StyleSheet } from 'react-native';

function Input(props) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{props.label}</Text>
            <TextInput
                style={styles.input}
                placeholder={props.placeholder}
                value={props.value}
                onChangeText={props.onChangeText}
                {...props}
            />
        </View>
    );
}

export default Input;

const styles = StyleSheet.create({
    container:{
        marginVertical: 8,
        marginHorizontal: 8
    },
    input: {
        backgroundColor: '#eee',
        padding: 8,
        borderRadius: 6,
        fontSize: 18,   
        color: 'black'
    },
    label: {
        fontSize: 12,
        color: 'black',
        marginBottom: 4,
    },
});