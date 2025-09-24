import Button from "./Components/Button/Button";
import Card from "./Components/Card/Card";
import Input from "./Components/Input/Input";
import List from "./Components/List/List";
import ListItem from "./Components/ListItem/ListItem";
import Wrapper from "./Components/Wrapper/Wrapper";
import Text from "./Components/Text/Text";
import { useRef, useState } from "react";
import classes from "./Global.module.css";


const App = () => {
  const searchValue = useRef('');
  const [univercities, setUnivercities] = useState([]);
  const api = 'http://universities.hipolabs.com/search?country=';

  const findUnivercities = () => {
     fetch(api + searchValue.current.value)
     .then(data => data.json())
     .then(result => setUnivercities(result))
  }

  return (
   <Wrapper>
      <Card className={classes.card}>
         <Text className={classes.text}> Country to search universities </Text> <br></br>
         <Input className={classes.input} propsRef={searchValue}  type='text' placeholder="write universities"/>
         <Button className={classes.button} onClick={findUnivercities}> Find universities</Button>

      </Card>
      <List className={classes.list}>
         {
          univercities.map(univer => {
            return (
              <ListItem className={classes['list-item']} key={Math.random()}>
               <Text> name: {univer.name}</Text>  
               <br />
               <Text> country:  {univer.country}</Text>  
               <br />
               <Text> web-page: {univer['web_pages']}</Text>
               <br />
               <Text> alpha two code: {univer['alpha_two_code']}</Text>
               <br />
               <Text> domain: {univer.domains[0]}</Text>
              </ListItem>
            )
          })
         }
      </List>
   </Wrapper>
  )
}

export default App
