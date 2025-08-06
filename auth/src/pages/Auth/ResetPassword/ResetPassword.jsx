import React from 'react'
import Card from '../../../components/Card'
import { Button, Center, Container, FormControl, FormErrorMessage, FormLabel, Input, Spinner, Stack, Text, useToast, } from '@chakra-ui/react'
import { Formik , Form , Field } from 'formik';
import { object, ref, string, } from 'yup';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation,} from '@tanstack/react-query';
import { verfiyForgotToken } from '../../../api/Query/userQuery';


const resetValidationSchema = object({
    password : string().min(6,'password must be atleast 6 digit').required("Password is required"),
    repeatPassword : string().oneOf([ref('password'),null],'password must mmatch').required('repaete password is required')
});


const ResetPassword = () => {

  const toast = useToast() ;
  const {token} = useParams() ;
  const navigate =useNavigate();

  const { mutate ,isLoading ,} = useMutation({
    mutationKey : ["verify-forgot-token"] ,
    mutationFn : verfiyForgotToken ,
    enabled: !! token ,  
    onError : (error)=>{
      toast({
        title:'Signup error' ,
        description: error.message ,
        status : 'error',
      });
      navigate("/signup") ;
    },
    onSettled : ()=>{
      navigate ('/reset-password-success')
    }
  });

  if(isLoading) {
    <Center h ='100vh'>
      <Spinner />
    </Center>
  }



  return (
    <Container>
      <Center minH='100vh'>
      <Card p={{base:'4',md:'10'}} showCard={true}>
                <Text mt='4' fontWeight='600' textStyle='h1'>Reset Password</Text>
                <Text textStyle='p2' color='black.60'mt='4'>Enter your new password</Text>
    
                <Formik initialValues={{
                    password: '',
                    resetPassword:'',
                }}
                onSubmit={(values)=>{
                    console.log(values) ;
                    mutate({token , password:values.password})
                }}
                validationSchema={resetValidationSchema}
                >
    
                {()=>(
                    <Form>
                    <Stack mt='8' spacing={6}>
                        <Field name='password'>
                         {({field,meta})=>(
                            <FormControl isInvalid={!!(meta.error && meta.touched)}>
                            <FormLabel htmlFor='password'>New Password</FormLabel>
                            <Input {...field}  name='password' type='password' placeholder='Enter  Your Password..' />
                            <FormErrorMessage>{meta.error}</FormErrorMessage>
                            </FormControl>
                         )}
                        </Field>
                                           
                        <Field name='repeatPassword'>
                            {({field,meta})=>(
                             <FormControl isInvalid={!!(meta.error && meta.touched)}>
                                <FormLabel htmlFor='repeatPassword'> Repeat New Password</FormLabel>
                                <Input {...field} name='repeatPassword' type='password' placeholder='Enter  Your repeatPassword..' />
                                <FormErrorMessage>{meta.error}</FormErrorMessage>
                            </FormControl>
                            )}
                        </Field>
                        
                        <Button w='full' type='submit'>Reset Password</Button>
                      </Stack>
                    </Form>
                )}
             </Formik>
        </Card>
    </Center>
    </Container>
    
  )
}

export default  ResetPassword ;
