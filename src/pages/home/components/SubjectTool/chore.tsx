import Icons from "@/components/Icons";
import { getSubjectMessages } from "@/services/search";

const subjectList = [
  {
    name: "Paleogeography",
    number: 218,
    icon: (props: any) => <Icons.SubjectPaleogeography {...props} />,
  },
  {
    name: "Paleoclimate",
    number: 55,
    icon: (props: any) => <Icons.SubjectPaleoclimate {...props} />,
  },
  {
    name: "Sedimentology",
    number: 0,
    icon: (props: any) => <Icons.SubjectSedimentology {...props} />,
  },
  {
    name: "Paleontology",
    number: 0,
    icon: (props: any) => <Icons.SubjectPal {...props} />,
  },
  {
    name: "Mineralogy",
    number: 0,
    icon: (props: any) => <Icons.SubjectMin {...props} />,
  },
  {
    name: "Igneous petrology",
    number: 0,
    icon: (props: any) => <Icons.SubjectLgne {...props} />,
  },
  {
    name: "Metamorphic Petrology",
    number: 0,
    icon: (props: any) => <Icons.SubjectMeta {...props} />,
  },
  {
    name: "Economical Geology",
    number: 0,
    icon: (props: any) => <Icons.SubjectEcon {...props} />,
  },
  {
    name: "Structure Geology",
    number: 0,
    icon: (props: any) => <Icons.SubjectStru {...props} />,
  },
  {
    name: "Tectonics",
    number: 0,
    icon: (props: any) => <Icons.SubjectTect {...props} />,
  },
  {
    name: "Geochronology",
    number: 0,
    icon: (props: any) => <Icons.SubjectGeoc {...props} />,
  },
  {
    name: "Mathematical Geosciences",
    number: 0,
    icon: (props: any) => <Icons.SubjectMath {...props} />,
  },
  {
    name: "Geochemistry",
    number: 0,
    icon: (props: any) => <Icons.SubjectGeochemistry {...props} />,
  },
  {
    name: "Geological Mapping",
    number: 0,
    icon: (props: any) => <Icons.SubjectGeoMap {...props} />,
  },
  {
    name: "Geomagnetism and Paleomagnetism",
    number: 0,
    icon: (props: any) => <Icons.SubjectGeomagnetism {...props} />,
  },
  {
    name: "Geophysic",
    number: 0,
    icon: (props: any) => <Icons.SubjectGeophysic {...props} />,
  },
  {
    name: "Geomorphology",
    number: 0,
    icon: (props: any) => <Icons.SubjectGeomorphology {...props} />,
  },
  {
    name: "Petroleum geology",
    number: 0,
    icon: (props: any) => <Icons.SubjectPetroleum {...props} />,
  },
]
  .map((item) => {
    const mesg = getSubjectMessages();
    item.number = mesg[item.name] ?? 0;
    return item;
  })
  .sort((a, b) => b.number - a.number);

export default subjectList;
