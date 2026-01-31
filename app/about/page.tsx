import { Box, Container, Heading, Text } from "@radix-ui/themes";
import Link from "next/link";

export default function AboutPage() {
  return (
    <Box className="min-h-screen bg-black py-16 text-white">
      <Container size="3">
        <Heading size="8" mb="4">
          About
        </Heading>
        <Text size="3" color="gray" mb="6">
          You navigated here from the Pages dropdown. The header button now shows &quot;About&quot; via useState.
        </Text>
        <Link href="/tutorial" className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white hover:bg-white/10">
          Dropdown tutorial
        </Link>
      </Container>
    </Box>
  );
}
