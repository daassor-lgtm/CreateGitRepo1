import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";
import { useToast } from "@/hooks/use-toast";
import { 
  Code2, 
  Shield, 
  Package, 
  Zap, 
  MessageSquare, 
  Database,
  Terminal,
  Gamepad2,
  Server,
  Copy,
  CheckCircle2,
  ChevronDown,
  ExternalLink
} from "lucide-react";

export default function Home() {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const discordId = "danielassor2012";

  const handleCopyDiscord = () => {
    navigator.clipboard.writeText(discordId);
    setCopied(true);
    toast({
      title: "הועתק בהצלחה!",
      description: `שם המשתמש ${discordId} הועתק ללוח.`,
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    {
      title: "פיתוח פלאגינים ב-Java",
      icon: <Code2 className="w-8 h-8 text-primary" />,
      description: "פיתוח ייעודי לשרתי Paper ו-Spigot. שימוש מלא ב-BukkitAPI ליצירת פקודות, אירועים (Events), וממשקי GUI מורכבים. קוד אופטימלי שנועד למנוע לאגים ולשפר את חווית המשחק."
    },
    {
      title: "ניהול הרשאות ותשתיות",
      icon: <Shield className="w-8 h-8 text-secondary" />,
      description: "הגדרה היררכית מלאה ב-LuckPerms (קבוצות, ירושה, meta). הגדרת הרשאות לפי עולמות ואינטגרציה עם PlaceholderAPI (PAPI) להצגת נתונים בזמן אמת."
    },
    {
      title: "עיצוב וחבילות משאבים",
      icon: <Package className="w-8 h-8 text-accent" />,
      description: "יצירת מודלים 3D ב-Blockbench וטקסטורות מותאמות. הטמעה מלאה ב-ItemsAdder, כולל צלילים מותאמים ו-blockstates ייחודיים."
    },
    {
      title: "מערכות Skript ואוטומציה",
      icon: <Zap className="w-8 h-8 text-yellow-500" />,
      description: "יצירת מכניקות משחק מותאמות אישית בעזרת SkBee ו-Skript. שימוש ב-Display Entities ואפקטים ויזואליים לנשקים ומערכות קרב."
    },
    {
      title: "אינטגרציה עם Discord",
      icon: <MessageSquare className="w-8 h-8 text-[#5865F2]" />,
      description: "חיבור מלא דרך DiscordSRV (גישור צ'אט, סנכרון דרגות). הגדרת Webhooks, בוטים בהתאמה אישית וניהול טוקנים לאבטחה מקסימלית."
    },
    {
      title: "כלכלה וניהול שרת",
      icon: <Database className="w-8 h-8 text-orange-500" />,
      description: "איזון מערכות כלכלה (Economy) מבוססות Vault. הגדרת חנויות שחקנים ו-EconomyShopGUI. אופטימיזציה לגרסאות 1.21.x, הגדרת Flags להפעלה ופתרון בעיות ביצועים."
    }
  ];

  const products = [
    {
      title: "החבילה הבסיסית",
      price: "בסיס",
      features: ["הגדרת שרת Paper מלאה", "אופטימיזציית ביצועים 1.21.x", "הגדרת LuckPerms בסיסית", "תמיכה ראשונית"],
      icon: <Server className="w-10 h-10 text-muted-foreground mb-4" />
    },
    {
      title: "חבילת הפרימיום",
      price: "מומלץ",
      features: ["פיתוח פלאגין Java ייעודי", "חבילת משאבים 3D מותאמת", "ממשקי GUI מתקדמים", "אופטימיזציה מלאה ואבטחה"],
      icon: <Gamepad2 className="w-12 h-12 text-primary mb-4" />,
      highlight: true
    },
    {
      title: "Discord Sync",
      price: "קהילה",
      features: ["חיבור מלא דרך DiscordSRV", "סנכרון צ'אט ודרגות", "בוט ניהול מתקדם", "הגדרת Webhooks ואבטחה"],
      icon: <Terminal className="w-10 h-10 text-[#5865F2] mb-4" />
    }
  ];

  return (
    <div className="relative min-h-screen bg-background overflow-hidden selection:bg-primary/30">
      
      {/* Abstract Background Blobs */}
      <div className="glow-blob bg-primary/20 w-[600px] h-[600px] top-[-200px] right-[-200px]" />
      <div className="glow-blob bg-secondary/10 w-[500px] h-[500px] bottom-[20%] left-[-100px]" />
      <div className="glow-blob bg-blue-500/15 w-[800px] h-[800px] top-[40%] right-[10%]" />

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass border-b-0 border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-display font-bold text-xl tracking-wider text-white">
            DANIEL<span className="text-primary">.</span>DEV
          </div>
          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-white/80">
            <button onClick={() => scrollTo('about')} className="hover:text-primary transition-colors">קצת עלי</button>
            <button onClick={() => scrollTo('services')} className="hover:text-primary transition-colors">שירותים</button>
            <button onClick={() => scrollTo('products')} className="hover:text-primary transition-colors">מוצרים</button>
            <Button onClick={() => scrollTo('contact')} size="sm" variant="glow" className="h-10">צור קשר</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background z-10" />
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="text-sm font-medium text-white/80">זמין לפרויקטים חדשים</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black font-display tracking-tight text-white mb-6 leading-tight"
          >
            Daniel <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Assor</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-muted-foreground font-medium max-w-3xl leading-relaxed mb-12"
          >
            מומחה פיתוח Minecraft & Discord <br className="hidden md:block" />
            <span className="text-white/60 text-lg md:text-xl">Java Developer | System Administrator</span>
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Button onClick={() => scrollTo('products')} size="lg" variant="glow" className="w-full sm:w-auto gap-2">
              <Package className="w-5 h-5" />
              צפו במוצרים
            </Button>
            <Button onClick={() => scrollTo('contact')} size="lg" variant="outline" className="w-full sm:w-auto gap-2 bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 text-white">
              <MessageSquare className="w-5 h-5" />
              צרו קשר בדיסקורד
            </Button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer"
          onClick={() => scrollTo('about')}
        >
          <ChevronDown className="w-8 h-8 text-white/40" />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading title="קצת עלי" subtitle="הסיפור מאחורי הקוד והשרתים" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-card p-8 md:p-10 rounded-3xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-bl-full blur-2xl" />
              <h3 className="text-2xl font-bold text-white mb-6">נעים להכיר, אני דניאל.</h3>
              <div className="space-y-6 text-white/70 leading-relaxed text-lg">
                <p>
                  אני מתמחה בבנייה ובאופטימיזציה של תשתיות שרתים מתקדמות לקהילות Minecraft ו-Discord. 
                </p>
                <p>
                  העבודה שלי משלבת פיתוח קוד נקי ב-Java (מבוסס BukkitAPI), יצירת מערכות אוטומציה ב-Skript, ועיצוב חוויות ויזואליות ייחודיות בעזרת מודלים תלת-ממדיים.
                </p>
                <p className="font-medium text-white/90 border-r-2 border-primary pr-4">
                  אני מאמין ששרת מצליח מתחיל בביצועים יציבים (גרסאות 1.21.x) ומסתיים בפרטים הקטנים שעושים את ההבדל עבור השחקן.
                </p>
              </div>
            </motion.div>

            <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="relative h-[400px] rounded-3xl overflow-hidden group"
            >
               <div className="absolute inset-0 bg-primary/20 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500 z-10" />
               <img 
                  src={`${import.meta.env.BASE_URL}images/minecraft-texture.png`} 
                  alt="Minecraft Aesthetic" 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute inset-0 border border-white/10 rounded-3xl z-20 pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 relative z-10 bg-black/20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading title="שירותים ויכולות" subtitle="פתרונות מקצה לקצה לקהילה שלך" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300 hover:border-primary/40 hover:shadow-[0_8px_30px_rgba(109,40,217,0.15)]"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-white/60 leading-relaxed text-sm">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading title="מוצרים נבחרים" subtitle="חבילות מותאמות אישית להזנקת השרת שלך" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative rounded-3xl p-1 ${product.highlight ? 'bg-gradient-to-b from-primary to-accent shadow-[0_0_40px_rgba(109,40,217,0.3)] md:-translate-y-4' : 'bg-white/10'}`}
              >
                <div className={`h-full rounded-[1.4rem] p-8 flex flex-col items-center text-center ${product.highlight ? 'bg-card' : 'bg-[#0f0f13]'}`}>
                  {product.highlight && (
                    <div className="absolute top-0 transform -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                      הבחירה הפופולרית
                    </div>
                  )}
                  {product.icon}
                  <h3 className="text-2xl font-bold text-white mb-2">{product.title}</h3>
                  <div className="text-primary font-medium mb-8 bg-primary/10 px-4 py-1 rounded-full">{product.price}</div>
                  
                  <ul className="space-y-4 mb-8 w-full text-right flex-grow">
                    {product.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-3 text-white/70">
                        <CheckCircle2 className={`w-5 h-5 shrink-0 ${product.highlight ? 'text-primary' : 'text-white/30'}`} />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    variant={product.highlight ? "glow" : "outline"} 
                    className={`w-full ${!product.highlight && 'bg-white/5 text-white hover:bg-white/10 border-white/10'}`}
                    onClick={() => scrollTo('contact')}
                  >
                    הזמן עכשיו
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative z-10 bg-gradient-to-b from-transparent to-black/40">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-12 md:p-16 rounded-[2.5rem] relative overflow-hidden border-primary/20"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(88,101,242,0.15),transparent_70%)]" />
            
            <MessageSquare className="w-16 h-16 text-[#5865F2] mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-4">בואו נדבר</h2>
            <p className="text-lg text-white/60 mb-10 max-w-lg mx-auto">
              הדרך המהירה והטובה ביותר להשיג אותי היא דרך הדיסקורד. זמין לשאלות, ייעוץ ופרויקטים חדשים.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="flex items-center gap-4 bg-black/40 border border-white/10 rounded-2xl p-2 pl-6 pr-2 w-full sm:w-auto">
                <button 
                  onClick={handleCopyDiscord}
                  className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-xl transition-colors"
                  title="העתק שם משתמש"
                >
                  {copied ? <CheckCircle2 className="w-5 h-5 text-secondary" /> : <Copy className="w-5 h-5" />}
                </button>
                <div className="flex flex-col text-right">
                  <span className="text-xs text-white/40 uppercase tracking-wider font-semibold">Discord Username</span>
                  <span className="text-xl font-mono font-bold text-white tracking-wide">{discordId}</span>
                </div>
              </div>

              <a 
                href={`https://discord.com/users/${discordId}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button className="w-full sm:w-auto h-[68px] px-8 rounded-2xl bg-[#5865F2] hover:bg-[#4752C4] text-white font-bold text-lg gap-2 shadow-[0_0_20px_rgba(88,101,242,0.3)]">
                  שלח הודעה <ExternalLink className="w-5 h-5" />
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5 text-center relative z-10 bg-black/50">
        <p className="text-white/40 text-sm font-medium">
          © {new Date().getFullYear()} Daniel Assor. כל הזכויות שמורות.
        </p>
      </footer>
    </div>
  );
}
