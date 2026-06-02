export default function buildCompetitionFormData(formData) {

  const formDataToSend =
    new FormData()

  // BASIC INFO

  formDataToSend.append(
    "title",
    formData.title
  )

  formDataToSend.append(
    "category",
    formData.category
  )

  formDataToSend.append(
    "description",
    formData.description
  )

  formDataToSend.append(
    "image",
    formData.image
  )

  formDataToSend.append(
    "tags",
    JSON.stringify(formData.tags)
  )

  // TIMELINE

  formDataToSend.append(
    "deadline",
    formData.deadline
  )

  formDataToSend.append(
    "startDate",
    formData.startDate
  )

  formDataToSend.append(
    "endDate",
    formData.endDate
  )

  formDataToSend.append(
    "announcementDate",
    formData.announcementDate
  )

  // PRIZE

  formDataToSend.append(
    "registrationFee",
    formData.registrationFee
  )

  formDataToSend.append(
    "prizePool",
    formData.prizePool
  )

  formDataToSend.append(
    "prizeDetails",
    formData.prizeDetails
  )

  // TEAM

  formDataToSend.append(
    "teamType",
    formData.teamType
  )

  formDataToSend.append(
    "minMembers",
    formData.minMembers
  )

  formDataToSend.append(
    "maxMembers",
    formData.maxMembers
  )

  // ARRAYS

  formDataToSend.append(
    "requirements",
    JSON.stringify(
      formData.requirements
    )
  )

  formDataToSend.append(
    "rules",
    JSON.stringify(
      formData.rules
    )
  )

  formDataToSend.append(
    "faqs",
    JSON.stringify(
      formData.faqs
    )
  )

  // ORGANIZER

  formDataToSend.append(
    "organizerName",
    formData.organizerName
  )

  formDataToSend.append(
    "organizerEmail",
    formData.organizerEmail
  )

  formDataToSend.append(
    "organizerWhatsapp",
    formData.organizerWhatsapp
  )

  formDataToSend.append(
    "academicLevel",
    formData.academicLevel
  );

  formDataToSend.append(
    "competitionMode",
    formData.competitionMode
  );

  formDataToSend.append(
    "organizerWebsite",
    formData.organizerWebsite
  )

  formDataToSend.append(
    "organizerInstagram",
    formData.organizerInstagram
  )

  formDataToSend.append(
    "organizerDescription",
    formData.organizerDescription
  )

  formDataToSend.append(
    "organizerLogo",
    formData.organizerLogo
  )

  return formDataToSend
}