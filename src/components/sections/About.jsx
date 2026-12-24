import { motion } from "framer-motion";

const skills = [
  "AWS", "Terraform", "Terragrunt", "Amazon EKS", "Docker", "Amazon ECR",
  "Jira Service Management", "Release Engineering", "CI/CD", "Python", "Bash",
  "Change Management", "Infrastructure Automation", "Incident Response",
  "TypeScript", "Node.js", "AWS Lambda", "Prisma", "Zod",
  "CloudFront", "Route 53", "CloudWatch",
  "Kubernetes", "Kafka", "GCP", "React", "Claude Code", "Codex",
];

export const About = () => {
  return (
    <section id="about" className="section-padding bg-bg relative">
      <div className="container-custom">
         
         <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
            {/* Text Content */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5 }}
               className="md:w-2/3"
            >
               <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">About Me</h2>
               <div className="space-y-4 text-muted text-lg leading-relaxed">
                  <p>
                    My path into platform engineering started with backend systems. At <span className="text-accent font-medium">Orium</span>, I built a Kafka-based inventory service for Harry Rosen. At <span className="text-accent font-medium">UniUni</span>, I built APIs for merchants to ship across borders and manage their own webhooks.
                  </p>
                  <p>
                    Today I work on how those services reach production. I designed a service desk in Jira Service Management and built release tooling that checks what was approved against what’s about to deploy. Engineers approve the change; the tooling handles the repetitive checks.
                  </p>
                  <p>
                    One decision I care about is how long to keep the previous version ready. I tied that window to release risk so teams have more time to roll back complex changes without keeping spare capacity running as long for routine ones.
                  </p>
               </div>
            </motion.div>
            
            {/* Stats */}
             <motion.div 
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: 0.2 }}
               className="md:w-1/3 flex flex-col justify-center gap-6"
            >
                <div className="p-6 bg-surface rounded-2xl border border-border/50 shadow-sm hover:border-accent/30 transition-colors">
                     <div className="text-4xl font-bold text-accent mb-1">Since 2019</div>
                     <div className="text-sm text-muted font-medium uppercase tracking-wider">Building production software</div>
                 </div>
                 <div className="p-6 bg-surface rounded-2xl border border-border/50 shadow-sm hover:border-accent/30 transition-colors">
                     <div className="text-4xl font-bold text-accent mb-1">2</div>
                     <div className="text-sm text-muted font-medium uppercase tracking-wider">Countries in Release Scope</div>
                 </div>
                 <div className="p-6 bg-surface rounded-2xl border border-border/50 shadow-sm hover:border-accent/30 transition-colors">
                     <div className="text-4xl font-bold text-accent mb-1">3</div>
                     <div className="text-sm text-muted font-medium uppercase tracking-wider">Cloud Platforms Operated</div>
                 </div>
            </motion.div>
         </div>

         {/* Skills */}
         <div className="mt-20">
            <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-6">Technologies &amp; Practices</h3>
            <div className="flex flex-wrap gap-3">
               {skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05, duration: 0.3 }}
                    className="px-4 py-2 bg-surface border border-border rounded-full text-sm font-medium text-muted-foreground hover:text-accent hover:border-accent/50 hover:bg-accent/5 transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
               ))}
            </div>
         </div>

      </div>
    </section>
  );
};
