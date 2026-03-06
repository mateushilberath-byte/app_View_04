import React from 'react';
import {View, Text} from 'react-native';

function App() {
  return(
<View style={{flex: 1, flexDirection: 'row', padding: 40, backgroundColor: 'grey', justifyContent: 'center'}}>
<View style={{height: 60, width: 50, backgroundColor: 'purple'}}>
</View>
<View style={{height: 60, width: 50, backgroundColor: 'red'}}>
</View>
<View style={{height: 60, width: 50, backgroundColor: 'darkgreen'}}>
</View>
</View>
  );
}
export default App;