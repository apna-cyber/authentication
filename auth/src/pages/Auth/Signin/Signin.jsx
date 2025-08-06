import {Box, Button, Center, Checkbox, Container, FormControl, FormErrorMessage, FormLabel, HStack, Input, Stack, Text, useToast, } from '@chakra-ui/react'
import React from 'react' 
import { Link } from 'react-router-dom' 
import { Formik , Form , Field } from 'formik';
import { object, string, } from 'yup';
import Card from '../../../components/Card';
import { useMutation } from '@tanstack/react-query';
import { signinUser } from '../../../api/Query/userQuery';
import useAuth from '../../../hooks/useAuth';



const signinValidationSchema = object({
  email : string().email('email is invalid').required("surname is required"),
  password : string().min(6,'password must be atleast 6 digit').required("Password is required"),
});

const Signin = () => {

  const toast =useToast();
  const {login} = useAuth();

  const {mutate , isLoading ,} = useMutation({
    mutationKey : ["signin"] ,
    mutationFn : signinUser ,
    onSuccess :(data)=>{
      const {token} = data;
      if(token){
        login(token);
      }
    },
    onError : (error)=>{
      toast({
        title:'Signin error' ,
        description: error.message ,
        status : 'error',
      });
    },
  });



  return (
    <Container  >
      <Center minH='100vh'>
        <Card>
          <Text fontWeight='600' textStyle='h1'>Welcome to Crypto App</Text>
          <Text textStyle='p2' color='black.60'mt='4'>Enter your credintials to access the account.</Text>
    
          <Formik initialValues={{
           email: 'test5@gmail.com',
           password: '1234567',
            }}
            onSubmit={(values)=>{
             /*console.log(values) ;*/
             mutate(values)
             /* or mutate({email:values.email , password: values.password ,}) */
             
            }}
            validationSchema={signinValidationSchema}
            >
    
            {()=>(
             <Form>
                <Stack mt='10' spacing={2}>
                  <Field name='email'>
                    {({field,meta})=>(
                      <FormControl isInvalid={!!(meta.error && meta.touched)}>
                       <FormLabel htmlFor='email'>Email</FormLabel>
                       <Input {...field} name='email' type='email' placeholder='Enter  Your Email..' />
                       <FormErrorMessage>{meta.error}</FormErrorMessage>
                     </FormControl>
                    )}
                  </Field>
                        
                  <Field name='password'>
                    {({field,meta})=>(
                     <FormControl isInvalid={!!(meta.error && meta.touched)}>
                        <FormLabel htmlFor='password'>Password</FormLabel>
                        <Input {...field}  name='password' type='password' placeholder='Enter  Your Password..' />
                       <FormErrorMessage>{meta.error}</FormErrorMessage>
                      </FormControl>
                    )}
                  </Field>
          
                  <HStack justify='space-between'>
                    <Checkbox defaultChecked >
                      <Text textStyle='p3'>
                        Remember me
                      </Text>
                    </Checkbox>
                    <Link to='/forgot-password'>
                      <Text textStyle='p3' as='span' color='p.purple'>Forgot Password ?</Text>
                    </Link>
                  </HStack>
                  <Box>
                    <Button isLoading={isLoading} w='full' type='submit' >Log-in</Button>
                    <Link to='/signup'>
                      <Button mt='3' w='full' variant='outline'>Create Account</Button>
                    </Link>
                  </Box>
                        
                </Stack>
              </Form>
            )}
          </Formik>
        </Card>
      </Center>
    </Container>
  )
}

export default Signin ;
