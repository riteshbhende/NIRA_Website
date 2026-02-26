import * as React from 'react';
import {
    Html,
    Body,
    Container,
    Text,
    Heading,
    Hr,
    Section,
    Preview,
    Tailwind
} from "@react-email/components";

export const ContactEmail = ({ name, email, subject, message }) => {
    return (
        <Html>
            <Preview>New Message from {name}</Preview>
            <Tailwind>
                <Body className="bg-white my-auto mx-auto font-sans">
                    <Container className="border border-solid border-[#eaeaea] rounded my-[40px] mx-auto p-[20px] w-[465px]">
                        <Heading className="text-black text-[24px] font-normal text-center p-0 my-[30px] mx-0">
                            New Contact Inquiry
                        </Heading>
                        <Text className="text-black text-[14px] leading-[24px]">
                            Hello Admin,
                        </Text>
                        <Text className="text-black text-[14px] leading-[24px]">
                            You have received a new message from <strong>{name}</strong> ({email}).
                        </Text>
                        <Section className="my-[32px]">
                            <Text className="text-black text-[14px] leading-[24px] font-bold">
                                Subject: {subject || 'No Subject'}
                            </Text>
                            <Hr className="border border-solid border-[#eaeaea] my-[26px] mx-0 w-full" />
                            <Text className="text-black text-[14px] leading-[24px]">
                                {message}
                            </Text>
                        </Section>
                        <Hr className="border border-solid border-[#eaeaea] my-[26px] mx-0 w-full" />
                        <Text className="text-[#666666] text-[12px] leading-[24px]">
                            This message was sent from the NIRA Contact Form.
                        </Text>
                    </Container>
                </Body>
            </Tailwind>
        </Html>
    );
};

export default ContactEmail;
