
import  { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';

import DismissKeyboard from '../../components/ui/dismissKeyboard/DismissKeyboard';
import QRCode from 'react-native-qrcode-svg';

function ProfileQR({navigation}) {
    const dataToEncode = useEffect("this is supper cool");  //get details from the state or jwt

    return (
        <DismissKeyboard>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'} // or 'height' or 'position'
                style={styles.container}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0} // Adjust offset as needed
            >
                <View style={styles.barcodeContainer} >
                    <Text>Show this barcode to Gym administrator to proceed</Text>
                    <QRCode
                        value={dataToEncode}
                        size={200} // Adjust size as needed
                        color="black" // Barcode color
                        backgroundColor="white" // Background color
                    />
                    <Text>Administrator will scan your barcode for approval.</Text>
                </View>
            </KeyboardAvoidingView>
        </DismissKeyboard>
    );
}

export default ProfileQR;

const styles = StyleSheet.create({
    container: {
        width: '100%',
        padding: 32,
        backgroundColor: '#fff',
        flex:1
    },
    barcodeContainer:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    }
});
