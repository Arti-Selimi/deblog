import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/client.ts";
import { hashPassword } from "../src/utils/auth.ts";

const connectionString =
  process.env.DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5432/deblog";
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

function findCitationOffsets(content: string, quote: string) {
  const blocks = content.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  for (let i = 0; i < blocks.length; i++) {
    const rawBlock = blocks[i] ?? "";
    const normalized = rawBlock.startsWith("> ") ? rawBlock.slice(2) : rawBlock;
    const idx = normalized.indexOf(quote);
    if (idx !== -1) {
      return {
        paragraphIndex: i,
        startOffset: idx,
        endOffset: idx + quote.length,
      };
    }
  }
  return {
    paragraphIndex: null,
    startOffset: null,
    endOffset: null,
  };
}

async function seed() {
  console.log("Seeding deblog database...");

  const demoPassword = hashPassword("password123");

  const arti = await prisma.user.upsert({
    where: { email: "arti@deblog.app" },
    update: {},
    create: {
      email: "arti@deblog.app",
      password: demoPassword,
      profile: {
        create: {
          username: "arti",
          displayName: "Arti Selimi",
          bio: "Essays on attention, software craft, and the books that stay open on my desk.",
        },
      },
    },
    include: { profile: true },
  });

  const elira = await prisma.user.upsert({
    where: { email: "elira@deblog.app" },
    update: {},
    create: {
      email: "elira@deblog.app",
      password: demoPassword,
      profile: {
        create: {
          username: "elira",
          displayName: "Elira Krasniqi",
          bio: "Literature student and avid marginalia writer. Reviewing translations and quiet novels.",
        },
      },
    },
    include: { profile: true },
  });

  const jon = await prisma.user.upsert({
    where: { email: "jon@deblog.app" },
    update: {},
    create: {
      email: "jon@deblog.app",
      password: demoPassword,
      profile: {
        create: {
          username: "jon",
          displayName: "Jon Berisha",
          bio: "Philosophy reader, history nerd, and espresso skeptic.",
        },
      },
    },
    include: { profile: true },
  });

  const blogsData = [
    {
      slug: "the-quiet-architecture-of-attention",
      title: "The quiet architecture of attention",
      subtitle: "On reading, thinking, and the things we choose to notice.",
      category: "Essay",
      tags: ["Essay", "Philosophy", "Psychology"],
      authorId: arti.id,
      createdAt: new Date("2026-12-20T10:00:00Z"),
      content: [
        "We live in a time where information is abundant, but attention has become increasingly scarce. Every day, we are presented with more ideas, more opinions, and more things demanding our attention than we could possibly process.",
        "Yet, somewhere along the way, we started confusing the accumulation of information with the development of understanding. We read more, but do we necessarily understand more?",
        "Perhaps the problem is not that we lack access to knowledge, but that we rarely give ourselves enough time to sit with it. To question it. To disagree with it. To connect it to something we already know.",
        "> The act of reading should not end when the last sentence is reached. Sometimes, that is where the real thinking begins.",
        "This is where attention becomes important. Not as a passive act of looking at something, but as an active decision to engage with an idea. To give it enough room to challenge what we believe.",
        "Writing in the margins is one way of doing this. A question, a disagreement, a connection to another idea. Small interruptions that turn reading into a conversation.",
        "When we revisit a book years later, the penciled notes feel like meeting a younger version of ourselves. The sentence that stopped us back then becomes a doorway back into how we were thinking.",
      ].join("\n\n"),
      margins: [
        {
          userId: arti.id,
          title: "Accumulation vs understanding",
          quote:
            "we started confusing the accumulation of information with the development of understanding.",
          content:
            "This is an interesting distinction. Knowing more doesn't necessarily mean understanding more.",
        },
        {
          userId: elira.id,
          title: "Reading as dialogue",
          quote: "Small interruptions that turn reading into a conversation.",
          content:
            "I think this is why writing things down helps me understand difficult concepts instead of just nodding along.",
        },
        {
          userId: jon.id,
          title: "Meeting our former selves",
          quote: "the penciled notes feel like meeting a younger version of ourselves.",
          content:
            "I just found my old copy of Seneca and barely recognized the things I underlined at nineteen.",
        },
      ],
      reviews: [
        {
          userId: elira.id,
          rating: 5,
          content:
            "A calm, unhurried essay that captures exactly why I keep coming back to paper books and shared annotations.",
        },
        {
          userId: jon.id,
          rating: 5,
          content:
            "Short enough to read with morning coffee, sharp enough to sit with for the rest of the week.",
        },
      ],
    },
    {
      slug: "notes-on-invisible-cities",
      title: "Notes on Invisible Cities",
      subtitle: "Why Italo Calvino's slender fable feels more alive on every rereading.",
      category: "Book Review",
      tags: ["Book Review", "Fiction", "Literature"],
      authorId: elira.id,
      createdAt: new Date("2026-12-18T14:30:00Z"),
      content: [
        "Most books ask you to walk forward from page one to the end. Italo Calvino's Invisible Cities invites you to wander in circles, dipping into a single page as though opening a window onto a strange piazza.",
        "Framed as a series of conversations between Marco Polo and the aging Kublai Khan, the book describes fifty-five imaginary cities—cities built on spiderwebs, cities mirrored in lakes, cities inhabited simultaneously by the living and the dead.",
        "> Every time I describe a city I am saying something about Venice.",
        "That confession near the center of the novel reframes everything before it. Every memory we carry, every story we tell about a distant place, quietly orbits the first place that taught us how to see.",
        "What makes the book endlessly annotatable is its restraint. Calvino rarely spends more than two pages on any city, leaving generous margins of silence for the reader's own associations to settle.",
        "If you have never read it, resist the urge to finish it in one sitting. Read two cities before sleep, leave a note beside the one that unsettles you, and let it rearrange the furniture of your imagination.",
      ].join("\n\n"),
      margins: [
        {
          userId: arti.id,
          title: "Venice as anchor",
          quote: "Every time I describe a city I am saying something about Venice.",
          content:
            "Makes me think of how every interface designer secretly measures new tools against the first workspace they loved.",
        },
        {
          userId: jon.id,
          title: "Generous silence",
          quote: "leaving generous margins of silence for the reader's own associations to settle.",
          content:
            "This is the real secret to short novels. They trust the reader to supply half the weight.",
        },
      ],
      reviews: [
        {
          userId: arti.id,
          rating: 5,
          content:
            "Made me pull Calvino back off the shelf tonight. Spot-on advice about pacing it slowly.",
        },
      ],
    },
    {
      slug: "why-commonplace-books-endure",
      title: "Why commonplace books endure",
      subtitle: "From Renaissance notebooks to digital margins—how copying teaches taste.",
      category: "Essay",
      tags: ["Essay", "History", "Reading"],
      authorId: jon.id,
      createdAt: new Date("2026-12-15T09:15:00Z"),
      content: [
        "Long before bookmarks, read-it-later queues, or searchable archives, careful readers kept commonplace books—blank ledgers where they copied passages by hand, grouped under headings like Solitude, Courage, or Architecture.",
        "The friction of transcribing a sentence forced a quiet audit. You only copied what genuinely earned the ink. Half of what seemed brilliant on first glance quietly evaporated under the weight of rewriting it.",
        "Today, saving a link takes a fraction of a second, which means our archives swell with things we never truly absorbed.",
        "> To copy a passage is to borrow the author's rhythm long enough to feel where your own voice diverges.",
        "Modern digital margins can recover some of that craft—not by automating summaries, but by asking us to choose the exact sentence that moved us and write a single honest line beside it.",
      ].join("\n\n"),
      margins: [
        {
          userId: elira.id,
          title: "The ink audit",
          quote: "You only copied what genuinely earned the ink.",
          content:
            "My phone screenshots folder desperately needs an ink audit.",
        },
      ],
      reviews: [
        {
          userId: elira.id,
          rating: 4,
          content:
            "Great framing of the difference between hoarding links and cultivating taste.",
        },
      ],
    },
  ];

  for (const data of blogsData) {
    const existing = await prisma.blog.findUnique({ where: { slug: data.slug } });
    if (existing) {
      console.log(`Skipping existing blog: ${data.slug}`);
      continue;
    }

    const blog = await prisma.blog.create({
      data: {
        userId: data.authorId,
        slug: data.slug,
        title: data.title,
        subtitle: data.subtitle,
        category: data.category,
        tags: data.tags,
        published: true,
        createdAt: data.createdAt,
        body: {
          create: {
            content: data.content,
          },
        },
      },
      include: { body: true },
    });

    if (!blog.body) continue;

    for (const m of data.margins) {
      const offsets = findCitationOffsets(data.content, m.quote);
      const citation = await prisma.citation.create({
        data: {
          blogBodyId: blog.body.id,
          text: m.quote,
          ...offsets,
        },
      });
      await prisma.margin.create({
        data: {
          blogId: blog.id,
          blogBodyId: blog.body.id,
          userId: m.userId,
          citationId: citation.id,
          title: m.title,
          content: m.content,
        },
      });
    }

    for (const r of data.reviews) {
      await prisma.review.create({
        data: {
          blogId: blog.id,
          userId: r.userId,
          rating: r.rating,
          content: r.content,
        },
      });
    }
    console.log(`Created blog: ${data.title}`);
  }

  console.log("Seed complete!");
  console.log("Demo accounts (password: password123):");
  console.log("  - arti@deblog.app");
  console.log("  - elira@deblog.app");
  console.log("  - jon@deblog.app");
}

seed()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
