import {
  ScrollView,
  View,
  Text,
  Image,
  SafeAreaView,
  TouchableOpacity,
  Modal,
  Pressable,
} from 'react-native'
import { useState } from 'react'
import { SkillCard } from './components/SkillCard'
import { ProjectCard } from './components/ProjectCard'

// ==================== INTERFACES ====================
interface PersonalInfo {
  name: string
  title: string
  avatar: any
  bio: string
}

interface Contact {
  icon: string
  label: string
  value: string
}

interface Skill {
  id: number
  emoji: string
  name: string
}

interface Project {
  id: number
  emoji: string
  title: string
  description: string
  tags: string[]
}

// ==================== DATOS ====================
const personalInfo = {
  name: 'Miguel Angel Rubiano Vargas',
  title: 'Desarrollador Full Stack',
  avatar: require('./assets/icon-Miguel-Rubiano.jpg'),
  bio: 'Soy un desarrollador apasionado por crear, aprender y compartir experiencias de proyectos funcionales. Me especializo en desarrollo móvil con React Native y aplicaciones web modernas. Me encanta aprender nuevas tecnologías constantemente para fortalecer mis conocimientos y habilidades.',
}

const contacts: Contact[] = [
  {
    icon: '📧',
    label: 'Email',
    value: 'miguela_rubianov@soy.sena.edu.co',
  },
  {
    icon: '📍',
    label: 'Ubicación',
    value: 'Bogotá, Colombia',
  },
  {
    icon: '🔗',
    label: 'GitHub',
    value: 'https://github.com/Miguelrubiano1211',
  },
]

const skills: Skill[] = [
  { id: 1, emoji: '⚛️', name: 'React Native' },
  { id: 2, emoji: '🌐', name: 'Desarrollo web' },
  { id: 3, emoji: '💙', name: 'TypeScript' },
  { id: 4, emoji: '📱', name: 'Expo' },
  { id: 5, emoji: '⚡', name: 'Node.js' },
  { id: 6, emoji: '🔥', name: 'Firebase' },
  { id: 7, emoji: '🐍', name: 'Python' },
  { id: 8, emoji: '🎯', name: 'Git & GitHub' },
]

const projects: Project[] = [
  {
    id: 1,
    emoji: '🎯',
    title: 'Mi App Personal y Portafolio',
    description:
      'Aplicación móvil para mostrar mi perfil profesional, habilidades y proyectos. Desarrollada con React Native, TypeScript y TailwindCSS para una experiencia visual moderna.',
    tags: ['React Native', 'TypeScript', 'TailwindCSS'],
  },
  {
    id: 2,
    emoji: '🌟',
    title: 'sistema de Gestión de Tareas',
    description:
      'aplicativo web para gestionar y administrar tareas diarias, en el aplicativo web se aplico inteligencia artificial para la organización automática de tareas y recordatorios personalizados, haciendolo mas facil de usar.',
    tags: ['React', 'Node.js', 'AI', "MySQL"],
  },
  {
    id: 3,
    emoji: '🚀',
    title: 'virtual vots',
    description:
      'plataforma de votación en línea segura y confiable, que permite a los usuarios crear y participar en votaciones de manera sencilla. Utiliza autenticación robusta y cifrado de datos para garantizar la integridad del proceso electoral.',
    tags: ['React Native', 'Node.js', 'MYSQL'],
  },

]

// ==================== COMPONENTE PRINCIPAL ====================
export default function App() {
  const [isAvatarModalVisible, setIsAvatarModalVisible] = useState(false)

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ========== HEADER ========== */}
        <View className="bg-blue-600 h-48 items-center justify-end pb-10">
          <Text className="text-white text-3xl font-bold tracking-wide">
            MI Aplicacion Personal
          </Text>
        </View>

        {/* ========== AVATAR ========== */}
        <View className="items-center -mt-16">
          <TouchableOpacity
            onPress={() => setIsAvatarModalVisible(true)}
            activeOpacity={0.8}
          >
            <Image
              source={personalInfo.avatar}
              className="w-32 h-32 rounded-full border-4 border-white"
            />
          </TouchableOpacity>
        </View>

        {/* ========== NOMBRE Y TÍTULO ========== */}
        <View className="items-center mt-4 px-5">
          <Text className="text-3xl font-bold text-gray-900">
            {personalInfo.name}
          </Text>
          <Text className="text-lg text-gray-600 mt-1">
            {personalInfo.title}
          </Text>
        </View>

        {/* ========== CONTACTO ========== */}
        <View className="mx-5 mt-6 bg-white rounded-xl p-5 border border-gray-200">
          {contacts.map((contact, index) => (
            <View
              key={index}
              className={`flex-row items-center ${
                index < contacts.length - 1 ? 'mb-4' : ''
              }`}
            >
              <Text className="text-2xl mr-3">{contact.icon}</Text>
              <View className="flex-1">
                <Text className="text-sm text-gray-500">{contact.label}</Text>
                <Text className="text-base text-gray-900 font-medium">
                  {contact.value}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* ========== SOBRE MÍ ========== */}
        <View className="mx-5 mt-6 bg-white rounded-xl p-5 border border-gray-200">
          <Text className="text-xl font-bold text-gray-900 mb-3">
            Sobre Mí
          </Text>
          <Text className="text-base text-gray-600 leading-6">
            {personalInfo.bio}
          </Text>
        </View>

        {/* ========== SEPARADOR ========== */}
        <View className="h-px bg-gray-300 mx-5 my-8" />

        {/* ========== MIS HABILIDADES ========== */}
        <View className="mx-5">
          <Text className="text-2xl font-bold text-gray-900 mb-4">
            💪 Mis Habilidades
          </Text>
          {skills.map((skill) => (
            <SkillCard key={skill.id} emoji={skill.emoji} name={skill.name} />
          ))}
        </View>

        {/* ========== SEPARADOR ========== */}
        <View className="h-px bg-gray-300 mx-5 my-8" />

        {/* ========== MIS PROYECTOS ========== */}
        <View className="mx-5 mb-10">
          <Text className="text-2xl font-bold text-gray-900 mb-4">
            🚀 Mis Proyectos
          </Text>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              emoji={project.emoji}
              title={project.title}
              description={project.description}
              tags={project.tags}
            />
          ))}
        </View>
      </ScrollView>

      {/* ========== MODAL AVATAR ========== */}
      <Modal
        visible={isAvatarModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsAvatarModalVisible(false)}
      >
        <Pressable
          className="flex-1 bg-black/90 justify-center items-center"
          onPress={() => setIsAvatarModalVisible(false)}
        >
          <View className="items-center justify-center w-full px-5">
            <Image
              source={personalInfo.avatar}
              className="w-full h-96 rounded-2xl"
              resizeMode="contain"
            />
            <TouchableOpacity
              onPress={() => setIsAvatarModalVisible(false)}
              className="mt-6 bg-white rounded-full py-3 px-8"
            >
              <Text className="text-gray-900 font-bold text-base">Cerrar</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  )
}
