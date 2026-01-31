import { Box, Card, Container, Heading, Text } from "@radix-ui/themes";
import Link from "next/link";

export default function TutorialPage() {
  return (
    <Box className="min-h-screen bg-black py-16 text-white">
      <Container size="3">
        <Heading size="8" mb="4">
          Dropdown tutorial
        </Heading>
        <Text size="3" color="gray" mb="6">
          How the Pages dropdown works in the header using useState and Next.js navigation.
        </Text>

        <Card size="3" className="space-y-6">
          <Heading size="5">1. Page state (useState first)</Heading>
          <Text as="p" size="2">
            The header keeps the current page in React state so the trigger button shows the active page (Tutorial, About, or FAQ). State is initialized to the first page: <strong>Tutorial</strong>.
          </Text>
          <pre className="overflow-x-auto rounded-lg bg-black/80 p-4 text-sm text-white/90">
{`const [page, setPage] = useState(PAGES[0].label);  // "Tutorial" first
const PAGES = [
  { label: "Tutorial", href: "/tutorial" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];`}
          </pre>

          <Heading size="5">2. Sync state with URL</Heading>
          <Text as="p" size="2">
            usePathname and useEffect keep the displayed page in sync when you navigate (e.g. via browser back or direct URL).
          </Text>
          <pre className="overflow-x-auto rounded-lg bg-black/80 p-4 text-sm text-white/90">
{`const pathname = usePathname();
useEffect(() => {
  const match = PAGES.find((p) => p.href === pathname);
  if (match) setPage(match.label);
}, [pathname]);`}
          </pre>

          <Heading size="5">3. Dropdown items navigate and set state</Heading>
          <Text as="p" size="2">
            Each dropdown item uses onSelect to update page state and push the route with useRouter.
          </Text>
          <pre className="overflow-x-auto rounded-lg bg-black/80 p-4 text-sm text-white/90">
{`<DropdownMenu.Item
  onSelect={() => {
    setPage(p.label);
    router.push(p.href);
  }}
>
  {p.label}
</DropdownMenu.Item>`}
          </pre>

          <Heading size="5">4. Trigger shows current page</Heading>
          <Text as="p" size="2">
            The Pages trigger button renders the current page label (e.g. Tutorial, About, FAQ) using the <strong>page</strong> state variable.
          </Text>
        </Card>

        <Box mt="6" className="flex gap-3">
          <Link href="/about" className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black hover:bg-white/90">
            About
          </Link>
          <Link href="/faq" className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white hover:bg-white/10">
            FAQ
          </Link>
          <Link href="/" className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white hover:bg-white/10">
            Home
          </Link>
        </Box>
      </Container>
    </Box>
  );
}
