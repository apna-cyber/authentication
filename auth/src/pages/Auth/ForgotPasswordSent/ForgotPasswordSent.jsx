import React from 'react'
import Card from '../../../components/Card'
import { Box, Button, Center, Icon, Text, VStack } from '@chakra-ui/react'
import { BsPatchCheckFill } from 'react-icons/bs'
import { useParams } from 'react-router-dom'



const ForgotPasswordSent = () => {




  const {email} = useParams();


  return (
    <Center minH='100vh'>
      <Card p={{base:'4',md:'10'}} showCard={true}>
        <VStack spacing={6}>
            <Icon as={BsPatchCheckFill} color='green' boxSize='48px'  />
            <Text textStyle='h4' fontWeight='medium' color='p.black'>Successfully Sent</Text>
            <Text textAlign='center' textStyle='p2' color='black.60'>
                We have sent instruction on how to reset your password to{' '} 
                <Box as='b' color='p.black'>{email}</Box> {' '}
                please follow the instruction from the email. we have sent you an email verifivation to
            </Text>
            
        </VStack> 
      </Card>
    </Center>
  )
}

export default ForgotPasswordSent
