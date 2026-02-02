import { IconButton, useDisclosure, Modal, ModalOverlay, ModalHeader, ModalBody, ModalFooter, Button, ModalContent, ModalCloseButton, Image, Text } from '@chakra-ui/react'
import { ViewIcon } from '@chakra-ui/icons';
import React from 'react'

const ProfileModal = ({user, children}) => {
    const { isOpen, onOpen, onClose } = useDisclosure();
  return (
    <>
        {children?(
            <span onClick={onOpen}>{children}</span>
        ) : (
            <IconButton display={{base:"flex"}} icon={<ViewIcon />} onClick={onOpen} />
        )}
        <Modal size="lg" isOpen={isOpen} onClose={onClose} isCentered>
            <ModalOverlay />
            <ModalContent h="410px">
            <ModalHeader fontSize="40px" fontFamily='Work sans' display='flex' justifyContent="center">{user.name}</ModalHeader>
            <ModalCloseButton />
            <ModalBody display='flex' flexDirection="column" alignItems="center" justifyContent="space-between">
                <Image borderRadius="full" boxSize="150px" src={user.pic} alt={user.name} />
                <Text fontSize={{base:"19px", md:"20px"}} fontFamily="Work sans" display="flex" justifyContent="center" mt="20px">Email: {user.email}</Text>
            </ModalBody>

            <ModalFooter display="flex" justifyContent="center">
                <Button colorScheme='green' mr={3} onClick={onClose}>
                    Close
                </Button>
            </ModalFooter>
            </ModalContent>
        </Modal>
    </>
  )
}

export default ProfileModal