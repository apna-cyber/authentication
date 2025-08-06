import { Box, Button, Center, Checkbox, Container, Flex, FormControl, FormErrorMessage, FormLabel, HStack, Input, Stack, Text, useToast,} from '@chakra-ui/react'
import React, { useState } from 'react'
import { Link, useNavigate} from 'react-router-dom'
import { Formik , Form , Field } from 'formik';
import { object, ref, string, } from 'yup';
import Card from '../../../components/Card';
import { useMutation } from '@tanstack/react-query';
import { signupUser } from '../../../api/Query/userQuery';



const signupValidationSchema = object({
    name : string().required("name is required"),
    surname : string().required("surname is required"),
    email : string().email('email is invalid').required("email is required"),
    password : string().min(6,'password must be atleast 6 digit').required("Password is required"),
    repeatPassword : string().oneOf([ref('password'),null],'password must mmatch').required('repaete password is required')
});


const Signup = () => {

  const [email,setEmail] = useState('');
  const navigate = useNavigate();

  
    const toast =useToast();
    const {mutate , isLoading ,} = useMutation({
      mutationKey : ["signup"] ,
      mutationFn : signupUser ,
      onSuccess : (data)=>{
        
        console.log(email)
        if(email){
          navigate(`/register-email-verify/${email}`);
        }
      },
      onError : (error)=>{
        toast({
          title:'Signup error' ,
          description: error.message ,
          status : 'error',
        });
      },
    });

  return (
    <Container>
        <Center minH='100vh'>
        <Card p='6' borderRadius='1rem' w='456px' >
            <Text fontWeight='600' textStyle='h1'>Welcome to Crypto App</Text>
            <Text textStyle='p2' color='black.60'mt='4'>Create a free account by filling data below.</Text>

            <Formik initialValues={{
                name: '',
                surname: '',
                email: '',
                password: '',
                repeatPassword: '',
            }}
            onSubmit={(values)=>{
              /*console.log(values) ;*/
              setEmail(values.email) ;
              mutate({
                firstName : values.name ,
                lastName : values.surname ,
                email : values.email ,
                password : values.password ,
              });
            }}
            validationSchema={signupValidationSchema}
            >

            {()=>(
                <Form>
                <Stack mt='10' spacing={2}>
                    
                    <Flex gap='4'  > 
                      <Field name='name'>
                      {({field,meta})=>(
                        <FormControl isInvalid={!!(meta.error && meta.touched)}>
                        <FormLabel htmlFor='name'>Name</FormLabel>
                        <Input {...field} name='name' placeholder='Enter Your Name...' />
                        <FormErrorMessage>{meta.error}</FormErrorMessage>
                      </FormControl>
                      )}
                      </Field>

                      <Field name='surname'>
                      {({field,meta})=>(
                        <FormControl isInvalid={!!(meta.error && meta.touched)}>
                        <FormLabel htmlFor='surname'>Surname</FormLabel>
                        <Input {...field} name='surname' placeholder='Enter Your Surname...' />
                        <FormErrorMessage>{meta.error}</FormErrorMessage>
                      </FormControl>
                      )}
                      </Field>
                      
                    </Flex>
      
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
                   
                      <Field name='repeatPassword'>
                      {({field,meta})=>(
                        <FormControl isInvalid={!!(meta.error && meta.touched)}>
                        <FormLabel htmlFor='repeatPassword'>Repeat Password</FormLabel>
                        <Input {...field} name='repeatPassword' type='password' placeholder='Enter  Your repeatPassword..' />
                        <FormErrorMessage>{meta.error}</FormErrorMessage>
                      </FormControl>
                      )}
                      </Field>
      
                    <Checkbox defaultChecked >
                      <Text textStyle='p3'>
                        I agree with {' '}
                        <Box as='span' color='p.purple'>Terms & Condition</Box>
                      </Text>
                    </Checkbox>
      
                    <Button isLoading={isLoading} type='submit'>Create Account</Button>
      
                    <Text>
                       Already have an account? {' '} 
                       <Link to='/signin'>
                         <Text as='span' color='p.purple'>Log in</Text> 
                       </Link>
                    </Text>
      
                  </Stack>
                </Form>
            )}
            </Formik>
          </Card>
        </Center>
    </Container>
    
  )
}

export default Signup ;
