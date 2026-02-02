import React from 'react'
import { Box, Container, Text, Tab, TabList, TabPanels, TabPanel, Tabs } from '@chakra-ui/react'
import Login from '../components/Authentication/Login';
import SignUp from '../components/Authentication/Signup';
import { useEffect } from 'react';
import { useHistory } from 'react-router-dom';

const Homepage = () => {

  const history = useHistory();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("userInfo"));

    if (user) history.push("/chats");
  }, [history]);

  return (
    <Container maxW='xl' centerContent>
      <Box d='flex' justifyContent='center' p={3} bg='white' w='100%' m='40px 0 15px 0' borderRadius='lg' borderWidth='1px'>
        <Text fontSize='4xl' fontFamily='Work Sans' color='black' align='center' fontWeight='300'>Baat-Cheet</Text>
      </Box>
      <Box bg="white" w="100%" p={4} borderRadius='lg' borderWidth='1px' color='black'>
        <Tabs variant='soft-rounded' colorScheme='green'>
          <TabList mb='1em'>
            <Tab width='50%'>Login</Tab>
            <Tab width='50%'>Sign Up</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <Login />
            </TabPanel>
            <TabPanel>
              <SignUp />
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Box>
    </Container>
  )
}

export default Homepage
