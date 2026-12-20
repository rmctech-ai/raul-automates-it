import { Card, CardContent } from "@/components/ui/card";
import { Server, Settings, Globe, Cloud as Mail, Zap, Users } from "lucide-react";
import { motion } from "framer-motion";
import profilePhoto from "@/assets/profile-photo.png";

const About = () => {
  const skills = [
    { icon: Server, label: "DNS Configuration", color: "text-primary" },
    { icon: Settings, label: "Linux Server Support", color: "text-accent" },
    { icon: Globe, label: "WordPress & CMS", color: "text-primary" },
    { icon: Mail, label: "AWS Cloud", color: "text-accent" },
    { icon: Zap, label: "Process Automation", color: "text-primary" },
    { icon: Users, label: "CRM Management", color: "text-accent" },
  ];

  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center lg:justify-start mb-8">
              <div className="relative group">
                <div className="absolute -inset-2 rounded-full bg-primary/40 blur-2xl opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative w-48 h-48 rounded-full overflow-hidden bg-white ring-4 ring-primary shadow-[0_0_45px_-5px_hsl(var(--primary))]">
                  <img
                    src={profilePhoto}
                    alt="Raul M. Cachola - AWS Certified Cloud Practitioner and AI Automation Specialist"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                About <span className="gradient-text">Me</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>

            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm <span className="text-foreground font-semibold">Raul M. Cachola</span>, an{" "}
                <span className="text-primary font-medium">AWS Certified Cloud Practitioner</span> and{" "}
                <span className="text-primary font-medium">AWS re/Start graduate</span>, and an AI Automation
                Specialist with a background in technical website support and business process automation.
              </p>
              <p>
                I previously worked as a <span className="text-primary font-medium">Technical Website Advisor at Concentrix</span>, supporting HostGator customers, where 
                I gained deep experience in DNS configuration, Linux server support, WordPress troubleshooting, 
                hosting management, and email setup across various platforms.
              </p>
              <p>
                Since 2024 I've built automations for clients in the US, UK and Australia using{" "}
                <span className="text-accent font-medium">n8n, Zapier, Make, GoHighLevel and the Claude API</span>.
                Through AWS re/Start I added hands-on cloud skills — VPCs, EC2, RDS, Lambda and CloudFormation —
                and I'm now bringing automation and cloud together.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-center lg:text-left text-foreground">Core Expertise</h3>
            
            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  viewport={{ once: true }}
                >
                  <Card className="card-hover group">
                    <CardContent className="p-6 text-center space-y-4">
                      <skill.icon className={`w-8 h-8 mx-auto ${skill.color} group-hover:scale-110 transition-transform duration-300`} />
                      <h4 className="font-semibold text-foreground text-sm">{skill.label}</h4>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="text-center space-y-2 p-4 rounded-xl bg-primary/5 border border-primary/10">
                <div className="text-3xl font-bold gradient-text">AWS</div>
                <div className="text-sm text-muted-foreground">Certified Cloud Practitioner</div>
              </div>
              <div className="text-center space-y-2 p-4 rounded-xl bg-primary/5 border border-primary/10">
                <div className="text-3xl font-bold gradient-text">re/Start</div>
                <div className="text-sm text-muted-foreground">AWS Graduate, 2026</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
