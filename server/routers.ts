import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { invokeLLM } from "./_core/llm";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Guide content procedures
  guide: router({
    // Get FAQ items
    getFAQ: publicProcedure.query(async () => {
      const faqItems = [
        {
          id: 'faq-1',
          question: 'What is the Cavity Structural Effect (CSE/EPS)?',
          answer: 'The Cavity Structural Effect (CSE), also known as the Effect of Hollow Structures (EPS), is a phenomenon where hollow or cavity-filled structures exhibit unusual gravitational properties. When properly configured, these structures can create localized gravitational anomalies that reduce or counteract Earth\'s gravitational field.',
          category: 'Theory',
        },
        {
          id: 'faq-2',
          question: 'How does the Grebennikov platform achieve antigravity?',
          answer: 'The platform achieves antigravity through the combination of the Cavity Structural Effect and electromagnetic systems. The honeycomb panels generate the CSE/EPS, while electromagnetic coils amplify and control this effect.',
          category: 'Theory',
        },
        {
          id: 'faq-3',
          question: 'What are the essential materials for construction?',
          answer: 'Essential materials include aluminum alloy tubing for the frame, aramid fiber honeycomb core with carbon fiber face sheets for the panels, high-voltage capacitors, electromagnetic coils, a frequency generator, and a power supply system.',
          category: 'Construction',
        },
        {
          id: 'faq-4',
          question: 'How long does assembly typically take?',
          answer: 'The complete assembly process typically takes 50-70 hours of work. This breaks down as: Frame Assembly (8-12 hours), Honeycomb Panel Installation (10-14 hours), Cabin Installation (6-8 hours), Control System Installation (12-16 hours), Electrical Systems Integration (8-10 hours), and Final Assembly & Testing (10-12 hours).',
          category: 'Construction',
        },
        {
          id: 'faq-5',
          question: 'What are the primary safety considerations?',
          answer: 'Safety considerations include high-voltage electrical systems, proper structural integrity verification, comprehensive testing before operation, emergency power-down systems, pilot safety restraints, and proper training before flight operations.',
          category: 'Safety',
        },
        {
          id: 'faq-6',
          question: 'What is the maximum altitude achievable?',
          answer: 'The maximum altitude depends on several factors including the electromagnetic system power, atmospheric conditions, and platform configuration. Based on Grebennikov\'s documented flights, the platform can achieve altitudes of several hundred meters.',
          category: 'Operation',
        },
        {
          id: 'faq-7',
          question: 'How is the platform controlled during flight?',
          answer: 'The platform is controlled through a joystick and rudder pedal system. The joystick controls vertical lift and forward/backward movement, while the rudder pedals control directional turning.',
          category: 'Operation',
        },
        {
          id: 'faq-8',
          question: 'What are the legal restrictions on operating the platform?',
          answer: 'Legal restrictions vary by country and jurisdiction. In most countries, aircraft require certification and licensing for operation. Consult with aviation authorities in your jurisdiction before operating.',
          category: 'Legal',
        },
        {
          id: 'faq-9',
          question: 'Can the platform be modified or customized?',
          answer: 'Yes, the platform can be modified, but modifications must be carefully planned to maintain structural integrity and proper functioning of the Cavity Structural Effect. Any modifications should be documented and tested thoroughly.',
          category: 'Maintenance',
        },
        {
          id: 'faq-10',
          question: 'What maintenance is required?',
          answer: 'Regular maintenance includes inspection of structural components, verification of fastener tightness, testing of electrical systems and sensors, inspection of honeycomb panels, and calibration of control systems.',
          category: 'Maintenance',
        },
        {
          id: 'faq-11',
          question: 'How do I troubleshoot common issues?',
          answer: 'Common issues include: No lift - verify electromagnetic coil power and frequency generator operation. Unstable flight - check sensor calibration and control system response. Instrument malfunction - verify electrical connections and test sensor operation.',
          category: 'Troubleshooting',
        },
        {
          id: 'faq-12',
          question: 'What is the expected flight duration?',
          answer: 'Flight duration depends on power system capacity and energy consumption. With a typical power supply system, flight duration can range from 30 minutes to several hours, depending on operational parameters.',
          category: 'Operation',
        },
        {
          id: 'faq-13',
          question: 'Are there alternative designs or configurations?',
          answer: 'Yes, the Grebennikov platform design can be adapted in various ways. Alternative configurations include different honeycomb panel arrangements, varying electromagnetic coil configurations, and different power supply systems.',
          category: 'Design',
        },
      ];
      return faqItems;
    }),

    // Get assembly stages
    getAssemblyStages: publicProcedure.query(async () => {
      const stages = [
        {
          stageNumber: 1,
          title: 'Frame Assembly',
          description: 'Construct the main structural frame that will support all other components.',
          estimatedTime: '8-12 hours',
        },
        {
          stageNumber: 2,
          title: 'Honeycomb Panel Installation',
          description: 'Install the seven honeycomb panels that generate the Cavity Structural Effect.',
          estimatedTime: '10-14 hours',
        },
        {
          stageNumber: 3,
          title: 'Cabin Installation',
          description: 'Install the pilot cabin with controls and instrumentation.',
          estimatedTime: '6-8 hours',
        },
        {
          stageNumber: 4,
          title: 'Control System Installation',
          description: 'Install the electromagnetic control system with power distribution.',
          estimatedTime: '12-16 hours',
        },
        {
          stageNumber: 5,
          title: 'Electrical Systems Integration',
          description: 'Integrate all electrical systems and verify functionality.',
          estimatedTime: '8-10 hours',
        },
        {
          stageNumber: 6,
          title: 'Final Assembly & Testing',
          description: 'Complete final assembly and perform comprehensive testing.',
          estimatedTime: '10-12 hours',
        },
      ];
      return stages;
    }),
  }),

  // AI Q&A Assistant
  chat: router({
    // Send message and get AI response
    sendMessage: publicProcedure
      .input(
        z.object({
          message: z.string().min(1).max(1000),
          context: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        try {
          const systemPrompt = `You are an expert assistant for the Grebennikov Antigravity Platform Guide. 
          You have comprehensive knowledge about:
          - The Cavity Structural Effect (CSE/EPS) and its principles
          - Platform construction and assembly procedures (6 stages)
          - Materials and components required
          - Control systems and flight operations
          - Safety procedures and legal considerations
          - Troubleshooting and maintenance
          
          Provide accurate, detailed, and helpful answers based on the guide content. 
          Be professional and safety-conscious in your responses.
          ${input.context ? `\nContext: ${input.context}` : ''}`;

          const response = await invokeLLM({
            messages: [
              {
                role: 'system',
                content: systemPrompt,
              },
              {
                role: 'user',
                content: input.message,
              },
            ],
          });

          const assistantMessage = response.choices[0]?.message?.content || 'Unable to generate response';

          return {
            success: true,
            message: assistantMessage,
            timestamp: new Date(),
          };
        } catch (error) {
          console.error('Chat error:', error);
          return {
            success: false,
            message: 'Unable to process your question. Please try again.',
            timestamp: new Date(),
          };
        }
      }),

    // Get contextual help for specific topics
    getContextualHelp: publicProcedure
      .input(
        z.object({
          topic: z.string(),
        })
      )
      .query(async ({ input }) => {
        const contextMap: Record<string, string> = {
          'cavity-structural-effect': 'The Cavity Structural Effect (CSE), also known as the Effect of Hollow Structures (EPS), is a phenomenon where hollow or cavity-filled structures exhibit unusual gravitational properties.',
          'frame-assembly': 'Stage 1 involves constructing the main structural frame using aluminum tubing and steel reinforcement plates.',
          'honeycomb-panels': 'The seven honeycomb panels are critical for generating the Cavity Structural Effect. They use aramid fiber cores with carbon fiber face sheets.',
          'control-system': 'The control system includes a joystick for vertical and forward/backward control, rudder pedals for directional control, and electromagnetic coil management.',
          'safety': 'Safety is paramount. Always verify all systems before operation, wear appropriate safety equipment, and maintain detailed documentation.',
        };

        return {
          topic: input.topic,
          context: contextMap[input.topic] || 'Topic not found. Please ask a specific question.',
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
