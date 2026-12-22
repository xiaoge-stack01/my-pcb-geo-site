// src/data/faqs.ts

export interface QA {
  q: string;
  a: string;
}

export interface FaqCategory {
  id: string;
  title: string;
  items: QA[];
}

export const faqData: FaqCategory[] = [
  {
    id: "general",
    title: "General (Office Hours, Privacy Policy, etc.)",
    items: [
      {
        q: "How large is your facility and where is it located?",
        a: "Shin currently has 3 manufacturing locations in Jiangxi Province and Guangdong Province, China. The Corporate headquarters is in Shenzhen, Guangdong, China."
      },
      {
        q: "What are your business hours?",
        a: "Our Office Hours are between 8:30 AM-5:30 PM GMT+8 from Monday to Friday. Our offices are closed on weekends and on all major Chinese holidays.\nOur manufacturing facility operates 24 hours a day.\nOne-to-one sales representative will respond to you once your requests received.\nWe frequently offer email support during off-hours and will try to get to your inquiry as soon as we are able to."
      },
      {
        q: "What is your Privacy Policy?",
        a: "Shin recognizes that privacy is of utmost importance. In all cases, we require that all employees comply with our Privacy Policy and any other appropriate confidentiality and security measures. We commit to the following:\n- Protecting all PCB and PCB assembly data provided to us by customers in all cases from being stolen, compromised, or used in violation with this policy.\n- Shin will not share, release, publish, disclose, rent, or sell any personally identifiable information to any third parties.\n- Providing transparency for our users in regards to the PCB data we collect and what we do with the data provided; including what access third parties have to user data.\n- Shin will duly inform users if their data is compromised and will lawfully surrender data to all legal authorities to the fullest extent if user data is compromised or violated on behalf of our failure to protect PCB and PCBA data."
      },
      {
        q: "How do I get Support?",
        a: "Please be in touch with our sales office or your sales representative:\nE-mail: shintech20210831@gmail.com\nTelephone: +86-13823210587\nWeChat: +86-13823210587\nWhatsApp: +86-13823210587"
      },
      {
        q: "What happens if I have a problem?",
        a: "We are committed to your satisfaction and please contact your salesperson immediately if you have a problem of any kind. If you ever feel that you've received a product or service that was below your expectation, please feel free to email directly to Shin's CEO Jiajing Cui at shintech20210831@gmail.com. Also, we would like to hear any suggestions you may have for improvements."
      },
      {
        q: 'Are your "Prototype" PCBs processed differently from your Standard PCBs or Advanced PCBs?',
        a: "No. Our Prototype PCBs, Standard PCBs or Advanced PCBs use the same premier manufacturing processes as our production circuit boards."
      }
    ]
  },
  {
    id: "ordering",
    title: "Ordering or quotation issues",
    items: [
      {
        q: "Is there any limit on minimum order quantity for bare PCB order or PCBA turnkey order?",
        a: "No, we don't have limit on MOQ both for bare PCB boards and PCB Assembly."
      },
      {
        q: "How can I take an order or get a quotation?",
        a: "Step 1: Send us your zipped files to shintech20210831@gmail.com\nFor bare PCB manufacturing, we require Gerber files RS-274X with an aperture list, an Excellon drill file, and a drill tool list (may be included in Excellon drill file), as well as your substrate, quantity, and lead time requirements.\nFor PCB assembly, we require PCB Design File (All Gerbers will be best, at least including copper layer(s), solder paste layers, and silkscreen layers), Pick and Place (Centroid), and BOM, as well as your quantity, and lead time requirements.\nStep 2: Get a quotation\nUsually, we will quote your PCBs or PCBA in 1-2 days.\nStep 3: Pay or Prepay\n1) 100% pay in advance for prototype, quick turn and mass production with cost less than $5000 (cost of parts procurement not included).\n2) 70% deposit in advance, 30% paid before shipping for cost above $5000 (cost of parts procurement not included).\n3) We offer credit accounts with 30-day payment terms to clients who have ordered on a frequent basis over a period of six months or more. Please reach shintech20210831@gmail.com if you want to apply for a credit account. We'll evaluate your order history and get back to you very quickly.\nStep 4: Verify the production data\nAn approval step for the production-ready data for your board will be set-up just before it goes into physical manufacture. Sometimes your data files may contain features that our automated PCB process cannot recognize. Or you may be worried that your first layout is not quite right. Anyway, our engineers will do a fully check to make sure the design is ok for produce. And an e-mail to advise you that the production files are ready will be send to you and we will wait to get your approval to fabricate or assemble.\nStep 5: Production\nOur manufacturing facility operates 24 hours a day. Your order will be arranged in line as soon as we get your approval through email.\nStep 6: Shipping\nAll orders are shipped from Monday to Friday. As every order is unique, shipping costs will vary depending on the size, weight, the freight carrier, the way you choose to get the goods, payment method and destination of your boards."
      },
      {
        q: "Do you offer free samples?",
        a: "We do not offer free PCBs. If you want to verify our quality prior to volume production, it's optimal to submit a prototype order. Once you've verified our quality, it's easy to repeat the order at any quantity you need."
      },
      {
        q: "Under which circumstances will you charge additional costs?",
        a: "If your board production requires special / advanced technique, additional costs will occur. Those advanced technique include: Laser drill, back drill, countersunk, counter bore, edges plated, skip V-scoring, half-cutted via, vias filled with epoxy, via in pad / vias filled with copper, requirement for 100% failure free in panel, special press-fit connectors, multi-type surface finish, multi-color silkscreen or solder mask, surface finish (ENIG) area in the boards exceed standard (15%), gold thickness exceeds standard of 1-3 micro inches, over-sized board (width size / length size 600mm or more than 600 mm), ultra small board (width size and length size are both less than 25 mm), special packing requirements, etc."
      },
      {
        q: "Do you have any cancellation fees?",
        a: "A prorated cancellation fee will be charged for cancelled orders depending on fabrication progress at the time of cancellation. Bare boards orders are subject to 100% cancellation fee. Please contact your salesperson immediately and follow up with e-mail to confirm and provide written record for any verbal cancellation."
      },
      {
        q: "Can I verify the production data before Shin starts manufacturing?",
        a: "Not sure about your artwork or how our engineers will interpret it? Sometimes your data files may contain features that our automated PCB process cannot recognize. Or you may be worried that your first layout is not quite right. Whatever your concern, we can give you the reassurance you need. An approval step for the production-ready data for your board will be set-up just before it goes into physical manufacture. As soon as our engineers have completed their checks, we will send you an e-mail to advise you that the production files are ready and waiting for your approval."
      },
      {
        q: "When do I pay a tooling NRE fee for my printed circuit board?",
        a: "You will only pay a Tooling charge if your order of bare board less than 5m²."
      },
      {
        q: "If I only have a minor change in my design, do you charge Tooling NRE?",
        a: "When we make any change to your printed circuit board, we assign it completely new tooling. This helps prevent old artwork or cnc programming from being used. Even a minor change will require the same process as new files, so a tooling charge may apply. Please contact your salesperson for details."
      },
      {
        q: "What is Test NRE?",
        a: 'The Test NRE is a one-time "non recurring expense" for electrical test. This charge is optional but when paid, all circuit boards will be tested each and every time that part number and revision is ordered without additional charge.'
      }
    ]
  },
  {
    id: "file-requirements",
    title: "File Requirements",
    items: [
      {
        q: "What files do you need to manufacture my printed circuit board?",
        a: "We require Gerber files RS-274X with an aperture list, an Excellon drill file, and a drill tool list (may be included in Excellon drill file)."
      },
      {
        q: "What file generating software would you recommend?",
        a: "There is no specific requirement on PCB design software. We can precisely manufacture your boards as long as you provide us with PCB design files in Gerber RS-274X format."
      },
      {
        q: "What CAM software do you use?",
        a: "We use Frontline's Genesis software for editing and viewing."
      },
      {
        q: "What files do you need to assembly my circuit boards?",
        a: "PCB Design File (all Gerbers will be the best, copper layer(s), solder paste layers, and silkscreen layers are essential), Pick and Place (Centroid), and BOM."
      },
      {
        q: "What is BOM? What info do you need to purchase components?",
        a: "BOM, short for bill of materials, is a comprehensive list of raw materials, items, assemblies and sub-assemblies, components etc. for product manufacturing. We require Manufacturer Part Number, Designator, Quantity and Description of components to quote for the assembly price."
      }
    ]
  },
  {
    id: "lead-time",
    title: "Lead time",
    items: [
      {
        q: "What is the expected lead time for a Bare PCB?",
        a: "Our lead time for mass production of circuit boards production is usually 5-15 work days, and 3-7 work days for prototype or quickturn PCBs orders.\nThe specific lead time is depending on your product specifications, quantity and if it is the season of order surged and amassed, and others. Urgent order is available (24 hours can be expected for 2-layer PCB less than 10 pcs) and extra fee will be required. Usually, we can speed up PCB manufacturing and finish the job within 1-4 working days."
      },
      {
        q: "What is the expected lead time for a PCBA order?",
        a: "Our lead time for turnkey PCB assembly orders is usually around 2-4 weeks; PCB manufacturing, component sourcing, and assembly will be finished within the lead time. For kitted PCBA service, 3-7 days can be expected if bare boards, components and other parts are ready.\nStill, the specific lead time is depending on your product specifications, quantity and if it is a time of peak purchasing and others. Urgent order is available (24 hours can be expected for small amount PCB Assembly if all parts are ready) and extra fee will be required. Usually, we can speed up PCB Assembly and finish the job within 1-4 working days."
      },
      {
        q: "Can you finish PCBs in a shorter time, 1-3 days for example?",
        a: "We can speed up PCB manufacturing and finish the job within 1-4 working days. But there will be rush fees. For expedited PCB production quote, please send your PCB design file and requirements on quantity & lead time to shintech20210831@gmail.com."
      },
      {
        q: "How do you calculate lead time for an order?",
        a: "The day order is processed and confirmed to customer is counted as Day 0. Lead time is counted from the next working day following payment receipt and confirmation of the order. It does not include weekends, public holidays and shipping time. Thus, orders placed on Sundays and holidays will be processed on the next working day."
      }
    ]
  },
  {
    id: "payment",
    title: "Payment and Invoice",
    items: [
      {
        q: "What payment methods are available?",
        a: "Currently we only accept PayPal and Western Union, Wire transfer. MoneyGram and Credit card are unaccepted. But you can release the payment using credit card via PayPal."
      },
      {
        q: "I didn't receive the PayPal link, how can I pay you?",
        a: "You may reach our salesman at shintech20210831@gmail.com for PayPal link. Or, you can directly pay money into our PayPal account shintech20210831@gmail.com, please remark the order number when releasing the payment."
      },
      {
        q: "Can I have a credit account?",
        a: "We offer credit accounts with 30-day payment terms to clients who have ordered on a frequent basis over a period of six months or more. Please reach shintech20210831@gmail.com if you want to apply for a credit account. We'll evaluate your order history and get back to you very quickly."
      },
      {
        q: "Do I have to pay upfront for my first order?",
        a: "Typically a prepayment may be requested for your first order."
      },
      {
        q: "I need invoice of my order. What should I do?",
        a: "Both paper invoice and invoice.pdf are available. You can make the request when placing your order, or contact your sales representative for it. Sending us an email at shintech20210831@gmail.com works too."
      },
      {
        q: "I need to add billing address on my invoice.",
        a: "Please send your billing address and the order number to shintech20210831@gmail.com. We'll send you confirmation after modification."
      }
    ]
  },
  {
    id: "shipping",
    title: "Shipping",
    items: [
      {
        q: "Do you offer free shipping? / How much does it cost for shipping?",
        a: "Normally we don't offer free shipping. However, we can assist to do the shipping and payment. Your sales representative will always be there for help.\nThe shipping cost depends on the way you choose to get the goods, the weight of the boards, the size of the freight and the carriers you decide.\nAs it's impossible to know the shipping weight at quote stage, you'll get a rough estimation of shipping fee during the Order Confirmation step once the shipping address and the freight carrier are known.\nFor Freight Prepaid, we charge shipping fee based on estimating your boards' total weight, freight size and the Express option you use. We'll refund the overcharge once the exact freight rates are known.\nFor Freight Collect, the shipping fee will be collected by your preferred carrier. We'll inform you the shipping price and send over payment link once production is completed."
      },
      {
        q: "What shipping options are available?",
        a: "We ship circuit boards with FedEX, DHL, UPS, TNT and other options. Normally, express is the fastest but also expensive one. Sea freight is a low-cost solution for big amounts.\nMost international shipments will include additional fees in the form of duties and taxes. The additional fees shall be borne by customers, which depends on the local customs law."
      },
      {
        q: "How long does it take for the shipping?",
        a: "Usually it takes 3-5 working days for international shipping. However, it may be extended in different cases.\nLegally we are not responsible for the delay, but we will also get in touch with the carrier to obtain the newest info.\nFor severely delayed orders, we will remake your products and re-ship to you while the extra charges can be covered by compensation from the freight carrier or borne by customers."
      },
      {
        q: "Who is responsible for import fees and custom charges on international order?",
        a: "All International customers are responsible for their own custom charges and import fees on all orders. And the duty may be waived or exempted in many countries and regions. We can declare your products at lower value to reduce the possibilities of you being charged by high duty fees. Reach us at shintech20210831@gmail.com or your sales representative to discuss details."
      },
      {
        q: "If I want to ship two orders together, how much money can I save?",
        a: "Please send order numbers along with the shipping address to shintech20210831@gmail.com, we will recalculate the shipping cost according to the final weight and tell the price difference asap."
      },
      {
        q: "I ordered 300 PCBs, can I get 150 PCBs first?",
        a: "Sure, we can ship any quantity of PCBs you need. Extra freight fee will be charged for separate shipping."
      },
      {
        q: 'I use the DHL tracking number you offered to check the shipment on DHL\'s website, but get an error message "No result found for your DHL query", what\'s wrong?',
        a: "It's very likely your package was just shipped and the shipment info hasn't been uploaded online. Please run a second check later. If you are unable to track the parcel in 48 hours, please contact us at shintech20210831@gmail.com or your sales representative for assistance."
      },
      {
        q: "What happens if UPS, FedEX, or DHL is late in delivering my order?",
        a: "We work very hard to make sure all your PCB orders get shipped on time. There are occasions, however, when the freight carriers have delays and/or make shipment errors. We regret when this happens but we cannot be responsible for delays by these carriers. However we will assist to get in touch with the express to obtain the newest info. For severely delayed orders, we will remake your products and re-ship to you if the extra charges be covered. Of course, the express company usually will be turned to for compensation."
      }
    ]
  },
  {
    id: "capabilities",
    title: "Capabilities and Technical Requirements",
    items: [
      {
        q: "What core thicknesses does Shin use for multi-layer circuit boards?",
        a: '.003", .004", .005", .008", .010", .014", .021", .028", .039", .059", .093" cores. Please contact your Shin representative as other thicknesses may also be available.'
      },
      {
        q: "What is the thickest printed circuit board you can process?",
        a: '.250"'
      },
      {
        q: "What is the thinnest printed circuit board you can process?",
        a: '.020" if ordered with solder HAL plating finish. Thinner if other plating options are used. Contact your salesperson for details.'
      },
      {
        q: "What is the largest PCB you can fabricate?",
        a: '37" x 120"'
      },
      {
        q: "What is your thickest copper capability?",
        a: "Up to 20 oz."
      },
      {
        q: "Can I order a different copper weight when I go to production PCB from prototype PCB?",
        a: "Yes, you can. The unit price may change but we will waive any Tooling charge."
      },
      {
        q: "Can you build RF applications?",
        a: "Yes. We stock several RF materials such as Rogers 4000, Teflon. All of the pricing is subject to change at any time without notice. We reserve the right to refuse any order at any time."
      },
      {
        q: "Will RoHS Lead-Free Custom Spec Boards be marked with lead-free symbol?",
        a: "RoHS compliant lead-free Custom Spec boards will be marked with a lead-free symbol if requested by customer. If not specifically indicated on fab drawing or requested in separate document, the lead-free symbol will not be added. No symbols of any kind are added to protos other than the work order number for fabrication identification purposes."
      },
      {
        q: "What do you need if I want my PCB panelized in array format?",
        a: "We recommend you send us your complete array pre-panelized. This allows you to set up the array exactly the way you want it. If you need us to set up your array, please be aware that additional engineering time may be billed."
      },
      {
        q: "I only have single PCB file; Can you panelize the file and manufacture boards in panels?",
        a: "Yes, we offer free PCB file panelization service. When submitting the order, please select panel Board Type, fill in panel number at Quantity section and panel size at Board Size section. Then follow our online guide to upload single PCB file and release the payment. Our engineers will panelize the file based on your circuit spec and send you the final panelized file for confirmation. Order production starts only with your permission."
      },
      {
        q: "Aluminum PCB's withstand voltage value.",
        a: 'If the PCB has high voltage resistance requirements, please write a note when placing the order. If the high voltage resistance test is required, please select the option of "high voltage resistance test", at the same time, the distance of the copper trace to the PCB outline and the hole outline should meet the requirements in the attached table: Withstand voltage is related to the distance between the conductor to the PCB edge. Conductor to PCB edge: 0.5mm (DC 1500V / AC 1300V), 1mm (DC 1800V / AC 1600V), 1.5mm (DC 2300V / AC 1800V), 2mm (DC 2500V / AC 2000V), 2.5mm (DC 3000V / AC 2600V), 3mm (DC 3300V / AC 3000V).'
      },
      {
        q: 'Are you "ISO9001", "UL", "TS16949", "RoHS" approved?',
        a: "Yes, We are ISO-9001, ISO14001, TS16949, UL, RoHS and AS9100 certified."
      },
      {
        q: "Which IPC standards do you manufacture relying on?",
        a: "PCBs will be manufactured to meet or exceed IPC-A-600 Class 2. This IPC specification gives an objective visual inspection baseline which PCBs must meet. We are happy for our products to be judged against internationally published standards to ensure our clients receive the standard of quality they expect. All our products will be suitable for applications where extended life and continuous service are expected."
      }
    ]
  }
];