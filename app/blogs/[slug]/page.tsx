import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { blogs, getBlogBySlug } from "@/lib/blogs";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import Image from "next/image";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const resolvedParams = await params;
  const blog = getBlogBySlug(resolvedParams.slug);
  
  if (!blog) {
    return {
      title: "Blog Not Found",
    };
  }

  return {
    title: blog.title,
    description: blog.description,
    keywords: blog.tags,
    openGraph: {
      title: blog.title,
      description: blog.description,
      type: "article",
      publishedTime: blog.date,
      authors: ["Ipsita Mondal"],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.description,
    },
  };
}

export async function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export default async function BlogDetail({ params }: Props) {
  const resolvedParams = await params;
  const blog = getBlogBySlug(resolvedParams.slug);

  if (!blog) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
      <Navigation />
      
      <main className="pt-32 pb-24 lg:pt-40 lg:pb-32 px-6 lg:px-12 max-w-[1100px] mx-auto min-h-screen">
        <header className="mb-12 border-b border-foreground/10 pb-12">
          <div className="flex gap-3 mb-8 flex-wrap">
            {blog.tags.map(tag => (
              <span key={tag} className="text-xs font-mono px-3 py-1 bg-foreground/5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-4xl lg:text-6xl font-display tracking-tight mb-6 leading-tight">
            {blog.title}
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            {blog.description}
          </p>
          <div className="text-sm font-mono text-muted-foreground flex items-center gap-4">
            <span>By Ipsita Mondal</span>
            <span>•</span>
            <span>{blog.date}</span>
          </div>

          {/* Project hero image */}
          <div className="relative w-full aspect-[16/9] mt-10 overflow-hidden rounded-2xl border border-foreground/10">
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              className="object-cover object-top"
              priority
            />
          </div>

          {blog.gallery && blog.gallery.length > 1 && (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {blog.gallery.slice(1).map((src) => (
                <div
                  key={src}
                  className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl border border-foreground/10"
                >
                  <Image
                    src={src}
                    alt={`${blog.title} — additional view`}
                    fill
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
          )}
        </header>

        <article className="prose prose-lg dark:prose-invert prose-headings:font-display max-w-none">
          <ReactMarkdown>{blog.content}</ReactMarkdown>
        </article>
      </main>

      <FooterSection />
    </div>
  );
}
