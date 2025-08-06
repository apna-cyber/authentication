import { Box, Button, Card, Checkbox, Flex, FormControl, FormLabel, HStack, Icon, Image, Input, Stack, Tag, Text, Textarea } from '@chakra-ui/react'
import React from 'react'
import { IoMdMail } from 'react-icons/io' ;
import InfoCard from '../../Dashboard/components/InfoCard';
import { AiTwotoneMessage } from 'react-icons/ai';


const SupportCard = () => {
  return (
    <>
      <Flex gap={6} flexDir={{base:'column',xl:'row'}} >
      <Stack maxW='24rem'>
        <Icon as={IoMdMail} boxSize={6} color='p.purple' />
        <Text  as='h1' textStyle='h1'>Contect-us</Text>
        <Text fontSize='sm' color='black.60'> Have a question or just want to know more ? feel free to reach out to us.</Text>
      </Stack>


      <Card px='6' py='3' borderRadius='1rem' flexGrow={1}>
        <Stack spacing={0}>
          <Text fontWeight='medium' fontSize='sm'>You will receive response within 24 hours of time of submit</Text>

          <HStack flexDir={{base:'column',md:'row'}} >
            <FormControl>
              <FormLabel>Name</FormLabel>
              <Input placeholder='Enter Your Name...' />
            </FormControl>
            <FormControl>
              <FormLabel>Surname</FormLabel>
              <Input placeholder='Enter Your Surname...' />
            </FormControl>
          </HStack>
          <FormControl>
            <FormLabel>Email</FormLabel>
            <Input type='email' placeholder='Enter  Your Email..' />
         </FormControl>
          <FormControl>
            <FormLabel>Message</FormLabel>
            <Textarea  placeholder='Enter  Your Message..' />
          </FormControl>
          <Checkbox defaultChecked >
            <Text fontSize='xs'>
              I agree with
              <Box as='span' color='p.purple'>Terms & Condition</Box>
            </Text>
           
          </Checkbox>
          <Button mb='1' fontSize='sm'>Send a Message</Button>
          <Button fontSize='sm' bg='#f3f3f7' color='black'  >Book a Meeting</Button>
        </Stack>

      </Card>
    </Flex>


    <Flex mt='2' flexDir={{base:'column',xl:'row'}} >
      <Stack maxW='25.5rem' w='full'>
        <Icon as={AiTwotoneMessage} boxSize={6} color='p.purple' />
        <Text  as='h2' textStyle='h2'>Live Chat</Text>
        <Text fontSize='sm' color='black.60'> Don’t have time to wait for the answer? Chat with us now.</Text>
      </Stack>

      <Stack>
      <InfoCard   imgUrl='/grid_bg.svg' text='Learn more about our real estate, mortgage, and  corporate account services ' tagText='Contect-Us' inverted={true} />
      </Stack>
    </Flex>
      
  </>
  
  )
}

export default SupportCard
