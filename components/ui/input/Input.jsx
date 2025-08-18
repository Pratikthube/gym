import { View, Text, TextInput } from 'react-native';
import { StyleSheet } from 'react-native';

function Input({suffix,style={}, ...props}) {
    return (
        <View style={[styles.container, style]}>
            <Text style={styles.label}>{props.label}</Text>
            <View style={styles.inputContainer}>
            <TextInput
                style={styles.input}
                placeholder={props.placeholder}
                value={props.value}
                onChangeText={props.onChangeText}
                {...props}
            />
            {suffix && <Text style={styles.suffix}>{suffix}</Text>}
            </View>
        </View>
    );
}

export default Input;

const styles = StyleSheet.create({
    container:{
        marginVertical: 8,
        marginHorizontal: 8,
    },
    input: {
        backgroundColor: '#eee',
        padding: 8,
        borderRadius: 6,
        fontSize: 18,   
        color: 'black',
        flex: 1,
    },
    label: {
        fontSize: 12,
        color: 'black',
        marginBottom: 4,
    },
    suffix: {
        fontSize: 12,
        color: 'black',
        marginTop: 4,
        marginLeft: 8,
    },
    inputContainer:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    }
});