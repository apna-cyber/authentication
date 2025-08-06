import React, { useEffect } from 'react'
import Card from '../../../components/Card'
import { Box, Button, Center, Container, Icon, Text, useToast, VStack } from '@chakra-ui/react'
import { MdEmail } from "react-icons/md";
import {useParams } from 'react-router-dom';

import { sendVerificationMail } from '../../../api/Query/userQuery';
import { useMutation } from '@tanstack/react-query';



const RegisterEmailVerify = () => {

  const toast =useToast();
  const {email} = useParams();
  

  const {mutate , isLoading ,} = useMutation({
    mutationKey : ["send-verification-mail"] ,
    mutationFn : sendVerificationMail ,
    onSettled :(data)=>{
      console.log(data)
    },
    onError : (error)=>{
      toast({
        title:'Signup error' ,
        description: error.message ,
        status : 'error',
      });
    }, enabled : !! email ,
  });

  useEffect(() => {
    mutate({ email });
  }, [email , mutate]);
  

  if(email===""){
    return <Center h='100vh'>Invalid Email</Center>
  }

  



  return (
    <Container>
      <Center minH='100vh'>

            <Card p={{base:'4',md:'10'}} showCard={true}>
           <VStack spacing={6}>
            <Icon as={MdEmail} color='p.purple' boxSize='48px'  />
            <Text textStyle='h4' fontWeight='medium' color='p.black'>Email Verification</Text>
            <Text textAlign='center' textStyle='p2' color='black.60'>
                We have sent a email verification to 
                <Box as='b' color='p.black'>{email}</Box>
                 if you didn'treceive it. click the button below</Text>
            <Button variant='outline' w='full' onClick={()=>{
              mutate({email}) 
              }} 
              isLoading={isLoading}
            >Re-Send Email</Button>
         </VStack> 
      </Card>
    </Center>
    </Container>
    
  )
}

export default RegisterEmailVerify ;
