import React from 'react'
import Card from '../../../components/Card'
import { Box, Button, Center, Icon, Text, VStack } from '@chakra-ui/react'
import { BsPatchCheckFill } from 'react-icons/bs'
import { Link } from 'react-router-dom'



const ResetPasswordSuccess = () => {
  return (
    <Center minH='100vh'>
      <Card p={{base:'4',md:'10'}} showCard={true}>
        <VStack spacing={6}>
            <Icon as={BsPatchCheckFill} color='green' boxSize='48px'  />
            <Text textStyle='h4' fontWeight='medium' color='p.black'>Reset Password Done</Text>
            <Text textAlign='center' textStyle='p2' color='black.60'>Now you can access your account</Text>
            <Box w='full'>
                <Link to='/signin'>
                    <Button w='full'>Signin</Button>
                </Link>
            </Box>
        </VStack> 
      </Card>
    </Center>
  )
}

export default ResetPasswordSuccess ;
