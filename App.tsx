import { NavigationContainer } from "@react-navigation/native";
import { StackNavigator } from "./src/navigator/StackNavogator";
import { Screen1 } from "./src/screens/Screen1";


const App = () => {
  return (
    <NavigationContainer>
      <Screen1 />
    </NavigationContainer>
  );
};

export default App;